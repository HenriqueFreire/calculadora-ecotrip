# Calculadora EcoTrip — Simulador de Impacto Ambiental para Viagens

Aplicação web em **HTML, CSS e JavaScript puro** (sem frameworks) que estima a emissão de **CO₂** de uma viagem, compara quatro meios de transporte (`bicicleta`, `carro`, `ônibus` e `caminhão`) e calcula o custo estimado para compensação em **créditos de carbono**.

Projeto desenvolvido como entrega do Lab Project **Calculadora EcoTrip: Simulador de Impacto Ambiental para Viagens**, da **Formação GitHub Copilot** (DIO).

## Demonstração

- **GitHub Pages:** <https://henriquefreire.github.io/calculadora-ecotrip/> *(após push e ativação de Pages → GitHub Actions)*

## Funcionalidades

- Autocompletar de **origem e destino** com base em 20 rotas entre cidades brasileiras.
- Busca bidirecional de distância (`A → B` e `B → A`), isolada em `RoutesDB.findDistance()` para facilitar troca futura por uma API real.
- Modo de **distância manual** para rotas não cadastradas.
- **Resultado detalhado** com rota, distância, transporte selecionado, emissão estimada e economia em relação ao carro.
- **Comparação visual** entre os quatro meios de transporte com barras proporcionais.
- Estimativa de **créditos de carbono** e faixa de preço em reais (`BRL`).

## Como o cálculo funciona

1. **Fatores de emissão médios (`kg CO₂ / km`):**
   - Bicicleta: `0`
   - Ônibus: `0.089`
   - Carro: `0.12`
   - Caminhão: `0.96`
2. **Emissão total:** `distância (km) × fator de emissão`.
3. **Economia vs. carro:** diferença absoluta e percentual em relação à emissão do carro para a mesma distância.
4. **Créditos de carbono:** `1 crédito = 1.000 kg de CO₂`, com faixa simulada de `R$ 50,00` a `R$ 150,00` por crédito (média de `R$ 100,00`).

## Ordem de construção dos arquivos

O desenvolvimento foi dividido em 6 etapas incrementais, cada uma com commit próprio:

1. `index.html` + `.gitignore` — estrutura HTML semântica com seções de resultado, comparação e créditos ocultas inicialmente.
2. `css/style.css` — paleta via variáveis CSS, convenção **BEM** e layout responsivo.
3. `js/routes-data.js` + `js/config.js` — base simulada de rotas brasileiras, fatores de emissão e parâmetros de créditos de carbono.
4. `js/calculator.js` + `tests/calculator.test.mjs` — motor puro de cálculo e testes unitários com `node:test`.
5. `js/ui.js` + `js/app.js` — renderização dinâmica e integração dos eventos do formulário.
6. `.github/workflows/deploy.yml` + `README.md` — workflow de deploy automático para o **GitHub Pages** e documentação.

## Exemplo de prompt estruturado utilizado

> *"Crie o arquivo `js/calculator.js` em JavaScript puro com funções puras e testáveis para calcular: (1) emissão de CO₂ por km e meio de transporte, (2) comparação ordenada entre todos os meios com percentual relativo ao carro, (3) economia em kg e percentual frente a uma linha de base e (4) créditos de carbono e faixa de preço. Não manipule o DOM dentro deste módulo."*

## Como executar localmente e testar

Basta abrir o arquivo `index.html` no navegador ou subir um servidor estático local.

Para executar os testes unitários do motor de cálculo:
```bash
node --test tests/calculator.test.mjs
```

## Publicação no GitHub Pages

1. Garanta que o repositório seja **público**.
2. Em **Settings → Pages**, selecione **Source: GitHub Actions**.
3. Caso o workflow não dispare automaticamente no primeiro push, abra a aba **Actions** → **Deploy GitHub Pages** → **Run workflow**.
