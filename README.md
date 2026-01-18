# Library Benchmarks - TS
Sistema benchmarking de bibliotecas implementado em TypeScript!
## 📋 Características

- **Sistema de Benchmarking**: Compara desempenho de operações de array entre implementações nativas, Lodash e Ramda
- **Configurável**: Tamanho do array, número de iterações, operações e bibliotecas personalizáveis
- **Análise Estatística**: Cálculo de velocidade relativa, médias por biblioteca, identificação do mais rápido
- **Exportação de Resultados**: Formatação legível e exportação JSON

## 📁 Estrutura do Projeto

```
.
├── index.ts          # Código fonte TypeScript completo
└── tsconfig.json     # Configuração do compilador TypeScript
```

## 🚀 Como Usar

### 1. Instalação

```bash
# Instalar TypeScript globalmente (se ainda não tiver)
npm install -g typescript

# Instalar dependências para benchmark completo (opcional)
npm install lodash @types/lodash ramda @types/ramda
```

### 2. Compilação

```bash
# Compilar TypeScript para JavaScript
tsc

# Ou compilar em modo watch (desenvolvimento)
tsc --watch
```

### 3. Execução

```bash
# Executar o benchmark com JavaScript nativo (sem dependências)
node dist/index.js

# Para benchmark completo com Lodash e Ramda:
# 1. Instale as dependências como acima
# 2. Modifique a configuração no arquivo index.ts
# 3. Recompile e execute
```

### 4. Uso como Módulo

```typescript
import { BenchmarkSuite, formatBenchmarkResults } from './index';

// Configurar benchmark
const config = {
    arraySize: 5000,
    iterations: 100,
    operations: ['map', 'filter', 'reduce'],
    libraries: ['native', 'lodash', 'ramda'] as const
};

// Executar benchmarks
const suite = new BenchmarkSuite(config);
const results = suite.runAllBenchmarks();

// Exibir resultados
console.log(formatBenchmarkResults(results));
```

## 📊 Operações Suportadas

- `map`: Transformação de elementos do array
- `filter`: Filtragem de elementos com condição
- `reduce`: Redução do array a um único valor
- `find`: Busca de primeiro elemento que satisfaça condição
- `sort`: Ordenação do array

## 🔧 Configuração Personalizada

```typescript
interface BenchmarkConfig {
    arraySize: number;           // Tamanho do array para testes
    iterations: number;          // Número de iterações por teste
    operations: OperationType[]; // Operações a testar
    libraries: ('native' | 'lodash' | 'ramda')[]; // Bibliotecas a comparar
}
```

## 📈 Resultados e Análise

O sistema fornece:

1. **Resultados Individuais**: Tempo de execução por operação e biblioteca
2. **Velocidade Relativa**: Comparação com o mais rápido (1x = mais rápido)
3. **Resumo Estatístico**: Médias, mais rápido geral e por operação
4. **Exportação JSON**: Resultados em formato estruturado

## 🎯 Exemplo de Saída

```
📊 RESULTADOS DOS BENCHMARKS
══════════════════════════════════════════════════

Operação: MAP
────────────────────────────────────────
🥇 Nativo  : 45.23ms (Mais rápido)
🥈 Lodash  : 52.67ms (1.16x mais lento)
🥉 Ramda   : 78.91ms (1.74x mais lento)

Operação: FILTER
────────────────────────────────────────
🥇 Nativo  : 32.15ms (Mais rápido)
🥈 Lodash  : 38.42ms (1.19x mais lento)
🥉 Ramda   : 56.78ms (1.77x mais lento)

📈 RESUMO DOS RESULTADOS:
🏆 Mais rápido no geral: Nativo
📊 Médias por biblioteca: { Nativo: 38.69, Lodash: 45.55, Ramda: 67.85 }
🚀 Mais rápido por operação: { map: 'Nativo', filter: 'Nativo', reduce: 'Nativo' }
```

## 💡 Conceitos TypeScript Demonstrados

- **Interfaces** para estruturas de dados (`BenchmarkResult`, `BenchmarkConfig`)
- **Type Aliases** com tipos literais (`OperationType`)
- **Classes** com modificadores de acesso (`private`)
- **Generics** avançados (`Record<string, BenchmarkResult[]>`)
- **Tipagem Forte** em parâmetros e retornos
- **Union Types** para valores restritos
- **Optional Chaining** e verificações de tipo

## 🛠️ Tecnologias

- **TypeScript 4.0+**
- **Node.js 14+** (para execução)
- **Lodash & Ramda** (opcional, para comparação completa)

## 📝 Notas

1. **Performance Real**: Resultados podem variar entre navegadores e versões do Node.js
2. **JIT Compilation**: O JavaScript nativo pode ser otimizado durante execução
3. **V8 Optimizations**: O motor V8 aplica otimizações que podem afetar resultados
4. **Tipagem em Runtime**: TypeScript não afeta performance em runtime (tipos são removidos)

## 📄 Licença

Este é projeto de estudo.

## 👨‍💻 Autor

https://github.com/Luizrdsx

---

**⚠️ Importante**: Para benchmark completo com Lodash e Ramda, instale as dependências e modifique a configuração no código fonte.
