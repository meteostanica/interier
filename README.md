# interier

kód pre vnutornú (hlavnú) jednotku meteostanice

## spustenie
1. nainštalujte si [python](https://python.org)
2. nainštalujte si [bun](https://bun.sh)
3. nainštalujte knižnice `bun i`
4. skopírujte súbor `.env.example` do `.env`
5. upravte súbor `.env` s vašimi hodnotami

## spustenie - getData (prijimanie dat z externej jednotky + interných senzorov)
1. nainstalujte kniznice bleak a dotenv (priklad `apt install python3-{bleak,dotenv,bme280}`)
2. spustite pomocou `python3 apps/ble.py`

## spustenie - postData (posielanie dát na externý server)
- spustite pomocou `bun apps/postData.js`

## spustenie - webserver (webserver na lokálnej sieti)
- spustite pomocou `bun apps/webserver.js`