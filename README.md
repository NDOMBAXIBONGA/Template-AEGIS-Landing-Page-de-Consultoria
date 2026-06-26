# AEGIS - Landing Page de Consultoria Premium (High-Ticket)

Bem-vindo ao **AEGIS**, um template de Landing Page de altíssimo padrão desenvolvido sob medida para consultorias jurídicas, contábeis, holdings familiares e assessoria de gestão de fortunas (wealth management).

Este projeto foi construído com foco em **autoridade visual, sofisticação estética e velocidade de carregamento instantânea (SEO e conversão máxima)**, utilizando tecnologias nativas e sem dependências pesadas.

---

## 📂 Estrutura do Projeto

O projeto é dividido em código de desenvolvimento (limpo e editável) e código de distribuição/produção (ofuscado e minificado):

```text
├── index.html        # Estrutura HTML5 final (Ofuscada e Minificada)
├── style.css         # Estilos finais de produção (Minificado)
├── script.js         # Código JS final de produção (Ofuscado)
├── obfuscate.py      # Script de automação e ofuscação (Python)
├── src/              # PASTA DE DESENVOLVIMENTO (Edite seus arquivos aqui)
│   ├── index.html    # HTML original limpo e comentado
│   ├── style.css     # CSS original comentado com variáveis
│   └── script.js     # Javascript original limpo e estruturado
└── assets/
    └── aegis-professional.png  # Imagem corporativa do especialista (autoridade)
```

---

## ⚡ Tecnologias Utilizadas

1. **HTML5 Semântico**: Estrutura amigável para buscadores (Google SEO) e totalmente acessível.
2. **CSS3 Moderno**: Variáveis (Custom Properties), CSS Grid, Flexbox e animações de alta performance rodando a 60fps.
3. **Vanilla Javascript**: Lógicas leves e assíncronas para controle de animações de scroll e comportamento do formulário.
4. **Sem Dependências**: Não necessita de frameworks pesados (React, Angular) ou pré-processadores. Abre instantaneamente em qualquer dispositivo.

---

## 🚀 Como Visualizar e Testar Localmente

Existem três formas simples de rodar a Landing Page em sua máquina de desenvolvimento:

### Método 1: Abertura Direta
- Basta dar um duplo clique no arquivo `index.html` para abri-lo diretamente em qualquer navegador (Chrome, Edge, Safari, Firefox).

### Método 2: Servidor Local Rápido (Python)
Se você deseja testar as lógicas dinâmicas simulando um servidor real:
1. Abra o terminal (Prompt de Comando ou PowerShell) na pasta do projeto.
2. Execute o comando:
   ```bash
   python -m http.server 8000
   ```
3. Acesse no seu navegador: [http://localhost:8000](http://localhost:8000)

### Método 3: Extensão VS Code
- Se utilizar o VS Code, instale a extensão **Live Server** e clique em **Go Live** no rodapé do editor para iniciar o hot-reload automático.

---

## ✍️ Como Customizar e Gerar a Versão Final (Build)

> [!IMPORTANT]
> **NÃO EDITE** os arquivos `index.html`, `style.css` e `script.js` na raiz do projeto diretamente. Eles são gerados automaticamente pelo script de compilação. **Sempre faça suas edições dentro da pasta `src/`**.

### 1. Editar os Arquivos de Origem
Abra a pasta `src/` e modifique os arquivos conforme suas necessidades:
- **src/index.html**: Altere cabeçalhos, headlines, descrições e FAQs.
- **src/style.css**: Mude a paleta de cores (no bloco `:root`) ou fontes.
- **src/script.js**: Altere as regras de validação ou efeitos interativos.

### 2. Compilar e Ofuscar os Arquivos
Após realizar as alterações nos arquivos da pasta `src/`, abra seu terminal no diretório do projeto e execute o script de automação para gerar os arquivos minificados/ofuscados na raiz:

```bash
python obfuscate.py
```

Isso atualizará instantaneamente os arquivos de produção (`index.html`, `style.css`, `script.js` na raiz) e sincronizará as mudanças de forma segura.

### 2. Customizar Paleta de Cores e Fontes
Toda a identidade visual da página é centralizada no topo do arquivo `style.css` sob a pseudo-classe `:root`. Para mudar as cores, basta alterar os códigos hexadecimais:

```css
:root {
    /* Cores de Fundo */
    --color-bg-deep: #FAF9F6;      /* Fundo Claro Principal */
    --color-bg-silk: #F3F1EC;      /* Fundo Secundário */
    --color-bg-card: #FFFFFF;      /* Fundo dos Cards */

    /* Acentos Metálicos (Champagne e Bronze) */
    --gold-primary: #C4A47C;
    --gold-dark: #9E7D56;

    /* Cores de Texto */
    --text-primary: #222427;       /* Grafite Macio (Evita fadiga de leitura) */
    --text-secondary: #5A5D64;
}
```

### 3. Substituir a Imagem de Autoridade
- A foto do sócio-fundador está localizada em `assets/aegis-professional.png`.
- Para substituí-la, basta salvar a sua foto corporativa retangular (proporção sugerida de 4:5 ou retrato vertical) na pasta `assets` com o mesmo nome (`aegis-professional.png`) ou atualizar o caminho na linha `182` do `index.html`.

### 4. Integrar o Formulário com um E-mail ou CRM
Atualmente, o formulário de qualificação de leads simula um envio seguro com criptografia e retorna um feedback de sucesso na tela. Para receber as mensagens dos clientes diretamente no seu e-mail de forma gratuita e sem backend:

1. Acesse o site do [Formspree](https://formspree.io/) ou [Web3Forms](https://web3forms.com/) e crie uma conta gratuita.
2. Copie a URL de endpoint gerada (ex: `https://formspree.io/f/seu_id`).
3. No arquivo `index.html`, substitua a tag do formulário:
   ```html
   <form class="consult-form" id="consult-form" action="SUA_URL_DO_FORMSPREE_AQUI" method="POST">
   ```
4. Se preferir integrar com CRMs (como Hubspot, RD Station ou ActiveCampaign), basta inserir o script fornecido pela plataforma no rodapé do `index.html`.

---

## 🌐 Como Publicar a Landing Page (Hospedagem)

Para colocar seu site no ar na internet de forma rápida, segura e profissional:

### Opção 1: Netlify ou Vercel (Recomendado - Gratuito)
1. Crie uma conta gratuita na [Netlify](https://www.netlify.com/) ou [Vercel](https://vercel.com/).
2. Arraste e solte a pasta do projeto diretamente na interface web deles.
3. Pronto! O site estará no ar com certificado SSL (https) gratuito em menos de 1 minuto. Você pode configurar o seu domínio próprio (`www.seuconsultorio.com.br`) facilmente nas configurações da plataforma.

### Opção 2: Hospedagem Tradicional (cPanel / Hostgator / Hostinger)
1. Acesse o gerenciador de arquivos da sua hospedagem contratada.
2. Faça o upload dos arquivos `index.html`, `style.css`, `script.js` e a pasta `assets` diretamente para a pasta raiz pública (geralmente chamada de `public_html`).

---

## 📄 Licença e Termos de Uso
Este template é configurado para uso profissional e corporativo. Sinta-se livre para editar, clonar e implantar para si mesmo ou para seus clientes comerciais.
