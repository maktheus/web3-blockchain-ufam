# Comandos de referencia

Comandos citados nos avisos/aulas. Rodar somente dentro do projeto correto.

## Testes sCrypt

```bash
mocha --no-config -r ts-node/register --timeout 40000
```

Sugestao de script em `package.json`:

```json
{
  "scripts": {
    "test:one": "mocha --no-config -r ts-node/register --timeout 40000"
  }
}
```

## Frontend HelloWorld sCrypt

```bash
npx create-react-app@latest helloworld --template typescript
cd helloworld
npx scrypt-cli@latest init
npx scrypt-cli@latest compile
npm start
```

Se a inicializacao do sCrypt falhar por falta de git configurado:

```bash
git config --global user.email "email@example.com"
git config --global user.name "Nome"
git init
git add .
git commit -m "Initialize project using Create React App"
npx scrypt-cli@latest init
npx scrypt-cli@latest compile
npm start
```

## Ajuste Linux para HelloWorld

No arquivo `config-overrides.js`, usar:

```js
if (scopePluginIndex != -1) {
  config.resolve.plugins.splice(scopePluginIndex, 1);
}
```

## Setup auxiliar sCrypt

```bash
git clone https://github.com/carlosamcruz/webtracksetup.git
```

Procedimento citado:

- apagar `node_modules/.cache`;
- apagar `node_modules/@scrypt-inc/bsv`;
- apagar `node_modules/scrypt-ts`;
- copiar `bsv` e `scrypt-ts` da pasta `webtracksetup/crack_scrypt_0.1.73` para `node_modules`;
- substituir os arquivos de `src`;
- compilar novamente;
- copiar `artifacts` para `src/contracts`;
- rodar `npm start`.

## Contrato Par ou Impar com HardHat

```bash
mkdir oddoreven
cd oddoreven
npm init -y
npm install hardhat
npx hardhat --init
npm i dotenv
npx hardhat compile
npx hardhat test --network hardhatMainnet
```

## Frontend Par ou Impar

```bash
npx create-react-app@latest oddorevenfrontend --template typescript
cd oddorevenfrontend
npm install react-router-dom
npm install web3
npm start
```
