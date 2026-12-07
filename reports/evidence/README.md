# Evidência T03-RPC · Counter na BSC Testnet

Esta evidência complementa a página 4 do [relatório](../pdf/relatorio-projetos-web3.pdf). A coleta foi feita em 7 de dezembro de 2026, às 19:51 em Manaus (23:51 UTC). Foram feitas apenas consultas de leitura.

| Campo | Resultado |
|---|---|
| Rede | BNB Smart Chain Testnet, chain ID 97 (`0x61`) |
| Endereço | `0x39d27535afd50d1e5982008c926dff3bbe43a2b1` |
| Bloco consultado | 147177291 (`0x8c5bf4b`) |
| Hash do bloco | `0x5d27325cf63e5239df44953c963c0b7ea6f7f05f0cf7e1426d8c4a643c1b5748` |
| Bytecode retornado | 1321 bytes |
| SHA-256 do bytecode decodificado | `7f5ebf3e26f45bae40b6f6cf2489e90040f7c53d0ccfdb21018e03ff96ffe1bc` |

Os dois [endpoints oficiais](https://docs.bnbchain.org/bnb-smart-chain/developers/json_rpc/json-rpc-endpoint/) retornaram conteúdo idêntico para o mesmo bloco. O JSON conserva os pedidos e as respostas completas de `eth_getCode`; da resposta do bloco foram preservados número, hash e timestamp. O SHA-256 é calculado sobre os bytes representados pelo hexadecimal, sem o prefixo `0x`.

- [Registro JSON da coleta](bsc-testnet-counter-evidencia.json)
- [Endereço no BscScan Testnet](https://testnet.bscscan.com/address/0x39d27535afd50d1e5982008c926dff3bbe43a2b1)

**O que comprova:** existia bytecode nesse endereço no bloco consultado. A coleta não identifica o autor do deploy, não substitui o recibo da transação de criação, não valida o comportamento do contrato e não verifica o código-fonte no explorador.

**O que continua faltando:** os quatro TXIDs integrais da BSV e as saídas originais das suítes Anchor e Hardhat não fazem parte desta coleta. Não foram executados novos testes funcionais.
