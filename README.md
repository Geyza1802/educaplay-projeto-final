# 🎓 EducaPlay: Pedagogia Gamificada

> Projeto de Desenvolvimento de Software (PDS)

O **EducaPlay** é uma plataforma educativa gamificada para crianças de **3 a 7 anos**. Ela une alfabetização, matemática e educação para a cidadania em minigames lúdicos, com controle de tempo de tela para os responsáveis e acompanhamento pedagógico do progresso da criança.

## 👩‍💻 Equipe

- Ana Flávia Moisés
- Nívea Avelino
- Geyza Gonçalves

## 📑 Sumário

1. [Classificação dos Requisitos](#-classificação-dos-requisitos)
2. [Backlog: 8 User Stories](#-backlog--8-user-stories)
3. [Requisitos Não Funcionais](#-requisitos-não-funcionais)
4. [Diagrama de Casos de Uso](#-diagrama-de-casos-de-uso)
5. [Resumo de Prioridades](#-resumo-de-prioridades-do-backlog)

---

## 📋 Classificação dos Requisitos

### Requisitos Funcionais (RF)

- Cadastro de perfis
- Controle de temporizador (SBP)
- Minigame de alfabetização
- Minigame de matemática
- Trilha da cidadania
- Dashboard de progresso
- Sistema de recompensas
- Seleção de avatares

### Requisitos Não Funcionais (RNF)

- Segurança e privacidade (LGPD)
- Interface responsiva (360px–1920px)
- Desempenho do timer (≤ 1s de latência)

---

## 📝 Backlog – 8 User Stories

Histórias no formato **Como / Quero / Para**, com cenários BDD.

### US01 · Cadastro de Perfis

| | |
|---|---|
| **Como** | Pai/mãe preocupado com a rotina |
| **Quero** | Cadastrar o perfil do filho com faixa etária |
| **Para** | Filtrar conteúdos adequados ao nível de desenvolvimento |

**Cenários BDD:**
- ✅ Cadastro com nome + idade (3–7 anos)
- ✅ Validação: idade fora do escopo → mensagem
- ✅ PIN dos pais protege a área de edição

### US02 · Timer SBP

| | |
|---|---|
| **Como** | Responsável que segue orientações de saúde |
| **Quero** | Timer que trava o app após o limite |
| **Para** | Evitar uso excessivo e prejudicial de telas |

**Cenários BDD:**
- ✅ Bloqueio em ≤ 1s ao atingir o limite
- ✅ Animação amigável de descanso exibida
- ✅ Fechar/reabrir retorna ao bloqueio (PIN)

### US03 · Módulo de Alfabetização

| | |
|---|---|
| **Como** | Criança em fase de alfabetização |
| **Quero** | Minigames de associação de vogais e fonemas |
| **Para** | Expandir vocabulário aprendendo brincando |

**Cenários BDD:**
- ✅ Acerto → som alegre + pontos computados
- ✅ 3 erros seguidos → resposta piscando (sem punição)
- ✅ Timer SBP → fase e pontuação salvas automaticamente

### US04 · Desafios de Matemática

| | |
|---|---|
| **Como** | Criança explorando raciocínio lógico |
| **Quero** | Quests de contagem interativa de objetos |
| **Para** | Compreender as 4 operações básicas visualmente |

**Cenários BDD:**
- ✅ Quests de contagem visual e interativa
- ✅ Progressão adequada à faixa etária
- ✅ Feedback imediato a cada resposta

### US05 · Trilha da Cidadania

| | |
|---|---|
| **Como** | Pai/mãe que educa além das matérias básicas |
| **Quero** | Mini-histórias sobre respeito e meio ambiente |
| **Para** | Filho desenvolva valores de cidadania desde cedo |

**Cenários BDD:**
- ✅ Mini-histórias interativas e ilustradas
- ✅ Temas: respeito, meio ambiente, diversidade
- ✅ Progresso salvo por perfil infantil

### US06 · Dashboard Pedagógico

| | |
|---|---|
| **Como** | Pai/mãe que apoia a aprendizagem |
| **Quero** | Relatório de acertos e tempo de uso do filho |
| **Para** | Identificar onde a criança precisa de mais estímulo |

**Cenários BDD:**
- ✅ Gráfico de acertos por módulo
- ✅ Tempo total de uso diário/semanal
- ✅ Sincronização com pontuação em tempo real

### US07 · Pontuação e Recompensas

| | |
|---|---|
| **Como** | Criança jogando a plataforma |
| **Quero** | Ganhar estrelas ao concluir missões educativas |
| **Para** | Manter-se motivada a progredir nos estudos |

**Cenários BDD:**
- ✅ 100% de acertos → +3 estrelas ao saldo
- ✅ 5 estrelas + 2 novas → saldo = 7 imediato
- ✅ Pontuação refletida em tempo real no Dashboard

### US08 · Customização de Avatar

| | |
|---|---|
| **Como** | Criança usuária do aplicativo |
| **Quero** | Personalizar personagem com pontos ganhos |
| **Para** | Expressar identidade no ambiente digital seguro |

**Cenários BDD:**
- ✅ Itens desbloqueáveis via pontos acumulados
- ✅ Prévia do avatar antes de confirmar mudança
- ✅ Personalização salva no perfil infantil

---

## 🛡️ Requisitos Não Funcionais

| ID | Requisito | Descrição |
|---|---|---|
| **RNF01** | 🔒 Segurança & Privacidade (LGPD) | Dados das crianças (nomes, idades, desempenho) armazenados com criptografia. Nenhum dado sensível exposto a terceiros. |
| **RNF02** | 📱 Usabilidade & Design Responsivo | Interface adaptável de 360px a 1920px. Botões e mecânicas com tamanho adequado ao toque infantil. Ícones coloridos em vez de textos densos. |
| **RNF03** | ⏱️ Desempenho do Timer SBP | Temporizador de tela com latência máxima de 1 segundo. Bloqueio acontece de forma precisa e sem atrasos no tempo configurado pelos pais. |

---

## 🧩 Diagrama de Casos de Uso

**Atores:** Responsável e Criança  |  **Sistema:** EducaPlay

```mermaid
flowchart LR
    R(["👤 Responsável"])
    C(["🧒 Criança"])

    subgraph EducaPlay
        UC1([Cadastrar Perfil Infantil])
        UC2([Configurar Temporizador])
        UC3([Visualizar Dashboard Pedagógico])
        UC4([Jogar Módulo de Alfabetização])
        UC5([Jogar Desafios de Matemática])
        UC6([Jogar Trilha da Cidadania])
        UC7([Acumular Pontuação])
        UC8([Customizar Avatar])
    end

    R --- UC1
    R --- UC2
    R --- UC3
    C --- UC4
    C --- UC5
    C --- UC6
    C --- UC7
    C --- UC8
```

| Ator | Casos de uso |
|---|---|
| **Responsável** | Cadastrar perfil infantil · Configurar temporizador · Visualizar dashboard pedagógico |
| **Criança** | Jogar módulo de alfabetização · Jogar desafios de matemática · Jogar trilha da cidadania · Acumular pontuação · Customizar avatar |

---

## 🎯 Resumo de Prioridades do Backlog

| Prioridade | User Stories |
|---|---|
| 🔴 **Alta** | US01 – Cadastro de Perfis<br>US02 – Timer SBP<br>US03 – Módulo de Alfabetização<br>US04 – Desafios de Matemática<br>US05 – Trilha da Cidadania |
| 🟡 **Média** | US06 – Dashboard Pedagógico<br>US07 – Pontuação e Recompensas |
| 🟢 **Baixa** | US08 – Customização de Avatar |

### Estatísticas do backlog

| Prioridade | Quantidade | % |
|---|---|---|
| 🔴 Alta | 5 | 62,5% |
| 🟡 Média | 2 | 25% |
| 🟢 Baixa | 1 | 12,5% |
| **Total** | **8** | **100%** |

---

## 📚 Glossário

- **SBP:** Sociedade Brasileira de Pediatria (referência para o controle de tempo de tela)
- **LGPD:** Lei Geral de Proteção de Dados
- **BDD:** Behavior-Driven Development (cenários de comportamento)
- **RF / RNF:** Requisitos Funcionais / Requisitos Não Funcionais
- **US:** User Story

---

<p align="center">Feito com 💜 por Geyza, Jayane e Karina</p>
