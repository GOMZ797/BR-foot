# Publicar no GitHub sem misturar com o PULSO

A conexão GitHub desta sessão está autenticada como `GOMZ797` e lista o repositório privado `Projeto-Pulso`, mas não expõe uma ação para criar um repositório remoto novo. Por isso, esta pasta foi preparada como repositório Git local, sem tocar no PULSO e sem configurar um remoto inexistente.

1. Abra https://github.com/new.
2. Crie `Brasil-Manager-26` como **Private**. Não inicialize com README, `.gitignore` ou licença, pois o primeiro commit já está nesta pasta.
3. Descompacte este pacote mantendo a pasta `.git` e entre na pasta `Brasil-Manager-26`.
4. Configure o endereço remoto e envie a branch `main`:

```bash
git remote add origin https://github.com/GOMZ797/Brasil-Manager-26.git
git push -u origin main
git push origin v10.0.0
```

O workflow `Quality Gate` executará `npm test` em pushes e pull requests para `main`.
