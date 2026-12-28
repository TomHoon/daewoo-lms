# 구조
lms/
├── docker-compose.yml
├── nginx/
│   └── default.conf
└── certbot/
    ├── conf/
    └── www/


# 구조에 맞게 셋팅하고 서버 띄우기
```
docker compose up -d
```

# 인증서 발급받기 
```
docker compose run --rm certbot certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  -d lms-daewoo.cloud \
  --email 본인이메일주소 \
  --agree-tos \
  --no-eff-email
```

# 발급은 아래 볼륨 폴더에 생성됨

```
certbot/conf/live/lms-daewoo.cloud/
├── cert.pem
├── chain.pem
├── fullchain.pem
└── privkey.pem
```

# 설정 및 검증 

```
docker compose exec nginx nginx -t
docker compose exec nginx nginx -s reload
```


# (선택) crontab으로 자동갱신 해놓기
```
crontab -e
```

```
0 3 * * * cd /home/사용자명/lms && docker compose run --rm certbot renew --quiet && docker compose exec -T nginx nginx -s reload
```