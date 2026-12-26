# Deploy

How this site runs on the VPS at `web.sanderenjoyce.nl`, the test subdomain (SAN-124). It uses the live API, so everything entered there goes into the live database.

Same setup as the other repos (`../sanderenjoyce-dev/docs/deploy.md`): a push to `main` runs CI, and after the checks pass the `deploy` job logs in to the VPS with a key that may only run `/usr/local/bin/deploy web`.

## How it works

- Next.js runs as a systemd service, `sanderenjoyce-web`, on `127.0.0.1:3000`. Apache is in front of it, with the certificate. No Docker: Node 24 is already on the VPS for the `sandervanstokkom` admin.
- `tools/deploy.sh` builds the site, puts the result in `releases/<date>-<commit>`, points `releases/current` to it and restarts the service. The old version keeps running during the build.
- If the build fails, nothing changes. If the new version doesn't answer, it goes back to the previous one. Both make the deploy job red.
- The configuration (`API_URL`) is in the service file; there is no `.env`.

## One-time setup

All on the VPS as `sander`, except where it says otherwise.

### 1. DNS

Add an A record for `web.sanderenjoyce.nl` to the VPS, the same address as `api.sanderenjoyce.nl`. Check: `dig +short web.sanderenjoyce.nl`

Also check that Node is there and port 3000 is free (the second command prints nothing):

```bash
/usr/bin/node -v    # v24
sudo ss -ltnp 'sport = :3000'
```

### 2. Fetch key and clone

```bash
ssh-keygen -t ed25519 -N "" -C vps-fetch-web -f ~/.ssh/gh_deploy_web
cat ~/.ssh/gh_deploy_web.pub
```

Add it to the GitHub repo `sanderenjoyce-web` as a **read-only** deploy key (Settings → Deploy keys). Then:

```bash
sudo install -d -o sander -g sander /var/www/web.sanderenjoyce.nl
GIT_SSH_COMMAND="ssh -F /dev/null -i ~/.ssh/gh_deploy_web -o IdentitiesOnly=yes" \
  git clone git@github.com:frsander1908/sanderenjoyce-web.git /var/www/web.sanderenjoyce.nl
```

### 3. Service

```bash
sudo cp /var/www/web.sanderenjoyce.nl/deploy/sanderenjoyce-web.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable sanderenjoyce-web
```

It starts at the first deploy. That one restart is the only thing the deploy may do with `sudo`:

```bash
echo 'sander ALL=(root) NOPASSWD: /usr/bin/systemctl restart sanderenjoyce-web' | sudo tee /etc/sudoers.d/sanderenjoyce-web
sudo chmod 440 /etc/sudoers.d/sanderenjoyce-web
sudo visudo -c
```

### 4. Deploy script

In `/usr/local/bin/deploy` (`sudo nano /usr/local/bin/deploy`), add to the first `case`:

```bash
	web)       dir=/var/www/web.sanderenjoyce.nl ;;
```

add `web` to the usage line, and add to the second `case`, above `*)`:

```bash
	web)
		tools/deploy.sh
		;;
```

Then the first deploy:

```bash
deploy web                                        # ends with: deployed web at <sha>
curl -I http://127.0.0.1:3000/inloggen            # 200
```

### 5. Apache and certificate

```bash
sudo a2enmod proxy proxy_http headers
sudo cp /var/www/web.sanderenjoyce.nl/deploy/web.sanderenjoyce.nl.conf /etc/apache2/sites-available/
sudo a2ensite web.sanderenjoyce.nl
sudo apache2ctl configtest && sudo systemctl restart apache2
sudo certbot --apache -d web.sanderenjoyce.nl --redirect
```

Check: `curl -I https://web.sanderenjoyce.nl/` gives a 303 to `/inloggen`, with `X-Robots-Tag: noindex, nofollow`.

### 6. Failed logins count per visitor

The API only believes the visitor's address from the servers in its `TRUSTED_PROXIES`. The VPS's own address is already in there for the legacy site, so nothing should have to change. Check it, because otherwise 10 failed logins block everyone for a day: log in once with a wrong password on `https://web.sanderenjoyce.nl`, then in DBeaver:

```sql
SELECT * FROM sanderenjoyce.memb_ipbans ORDER BY id DESC LIMIT 1;
```

`ipadres` must be your own address, not that of the VPS.

### 7. Automatic deploy

On the Mac or the VPS, in a temporary folder:

```bash
cd "$(mktemp -d)"
ssh-keygen -t ed25519 -N "" -C gha-deploy-web -f deploy_web
```

Add the public key to `~sander/.ssh/authorized_keys` on the VPS, on its own line:

```
command="/usr/local/bin/deploy web",restrict ssh-ed25519 AAAA... gha-deploy-web
```

In the GitHub repo, under Settings → Secrets and variables → Actions:

- **Secrets:** `DEPLOY_SSH_KEY` (the private key `deploy_web`) and `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER` and `DEPLOY_KNOWN_HOSTS` with the same values as in the other repos.
- **Variables:** `DEPLOY_ENABLED` = `true`. Without it the deploy job is skipped.

Delete the two key files, re-run the newest CI run on `main` and check that the deploy job ends with `deployed web at <sha>`.

## Day to day

- Manual deploy: `deploy web`
- Logs: `sudo journalctl -u sanderenjoyce-web -n 100`
- After a change in `deploy/`: copy the file again (step 3 or 5). A deploy doesn't do that. For the vhost, make the same change in `web.sanderenjoyce.nl-le-ssl.conf`, which certbot made.
- Back to the previous version by hand:

  ```bash
  cd /var/www/web.sanderenjoyce.nl && ls releases
  ln -sfn <previous> releases/current && sudo systemctl restart sanderenjoyce-web
  ```
