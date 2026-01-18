// ============================================================================
// SISTEMA DE BENCHMARKS DE BIBLIOTECAS EM TYPESCRIPT PURO
// ============================================================================

// 1. DEFINIÇÃO DE TIPOS E INTERFACES

/**
 * Resultado de um benchmark individual
 */
interface BenchmarkResult {
    /** Nome da biblioteca testada (Nativo, Lodash, Ramda) */
    library: string;
    
    /** Operação realizada (map, filter, reduce, find, sort) */
    operation: string;
    
    /** Tempo de execução em milissegundos */
    timeMs: number;
    
    /** Velocidade relativa (1 = mais rápido, >1 = mais lento) */
    relativeSpeed: number;
    
    /** Número de iterações realizadas */
    iterations: number;
    
    /** Tamanho do array testado */
    arraySize: number;
}

/**
 * Tipo literal para operações suportadas
 */
type OperationType = 
    | 'map' 
    | 'filter' 
    | 'reduce' 
    | 'find' 
    | 'sort'
    | 'flatMap'
    | 'groupBy';

/**
 * Configuração para um benchmark
 */
interface BenchmarkConfig {
    /** Tamanho do array para testes */
    arraySize: number;
    
    /** Número de iterações para cada teste */
    iterations: number;
    
    /** Operações a serem testadas */
    operations: OperationType[];
    
    /** Bibliotecas a serem comparadas */
    libraries: ('native' | 'lodash' | 'ramda')[];
}

/**
 * Resultado agregado de todos os benchmarks
 */
interface BenchmarkSummary {
    /** Resultados individuais */
    results: BenchmarkResult[];
    
    /** Biblioteca mais rápida no geral */
    fastestOverall: string;
    
    /** Média de tempo por biblioteca */
    averagesByLibrary: Record<string, number>;
    
    /** Operação mais rápida por biblioteca */
    fastestByOperation: Record<string, string>;
}

// 2. CLASSE PRINCIPAL DE BENCHMARKS

/**
 * Classe principal para execução de benchmarks
 */
class BenchmarkSuite {
    /** Dados privados da classe */
    private data: number[];
    private config: BenchmarkConfig;

    /**
     * Construtor da classe BenchmarkSuite
     * @param config Configuração dos benchmarks (opcional)
     */
    constructor(config?: Partial<BenchmarkConfig>) {
        // Configuração padrão
        this.config = {
            arraySize: 10000,
            iterations: 100,
            operations: ['map', 'filter', 'reduce'],
            libraries: ['native', 'lodash', 'ramda'],
            ...config
        };

        // Gerar array de números aleatórios para testes
        this.data = this.generateTestData(this.config.arraySize);
    }

    /**
     * Gera dados de teste para os benchmarks
     * @param size Tamanho do array a ser gerado
     * @returns Array de números aleatórios
     */
    private generateTestData(size: number): number[] {
        return Array.from(
            { length: size }, 
            (_, i) => Math.random() * 1000
        );
    }

    /**
     * Obtém o tempo atual em milissegundos
     * Compatível com Node.js e navegador
     * @returns Timestamp atual em milissegundos
     */
    private getTime(): number {
        if (typeof performance !== 'undefined' && performance.now) {
            return performance.now();
        } else if (typeof process !== 'undefined' && process.hrtime) {
            // Fallback para Node.js sem performance API
            const [seconds, nanoseconds] = process.hrtime();
            return seconds * 1000 + nanoseconds / 1000000;
        } else {
            // Fallback final usando Date
            return Date.now();
        }
    }

    /**
     * Executa benchmark da operação MAP
     * @returns Array de resultados para operação MAP
     */
    private benchmarkMap(): BenchmarkResult[] {
        const results: BenchmarkResult[] = [];
        const { iterations, libraries } = this.config;

        // Função de transformação para map
        const mapFn = (x: number) => x * 1.5 + Math.sin(x) * 100;

        // Benchmark da implementação nativa
        if (libraries.includes('native')) {
            const start = this.getTime();
            for (let i = 0; i < iterations; i++) {
                this.data.map(mapFn);
            }
            const timeMs = this.getTime() - start;
            
            results.push({
                library: 'Nativo',
                operation: 'map',
                timeMs,
                relativeSpeed: 1, // Será atualizado posteriormente
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Lodash (se disponível)
        if (libraries.includes('lodash') && typeof _ !== 'undefined') {
            const start = this.getTime();
            for (let i = 0; i < iterations; i++) {
                _.map(this.data, mapFn);
            }
            const timeMs = this.getTime() - start;
            
            results.push({
                library: 'Lodash',
                operation: 'map',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Ramda (se disponível)
        if (libraries.includes('ramda') && typeof R !== 'undefined') {
            const start = this.getTime();
            for (let i = 0; i < iterations; i++) {
                R.map(mapFn, this.data);
            }
            const timeMs = this.getTime() - start;
            
            results.push({
                library: 'Ramda',
                operation: 'map',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        return this.calculateRelativeSpeed(results);
    }

    /**
     * Executa benchmark da operação FILTER
     * @returns Array de resultados para operação FILTER
     */
    private benchmarkFilter(): BenchmarkResult[] {
        const results: BenchmarkResult[] = [];
        const { iterations, libraries } = this.config;

        // Função de filtro
        const filterFn = (x: number) => x > 500 && x < 800;

        // Benchmark da implementação nativa
        if (libraries.includes('native')) {
            const start = this.getTime();
            for (let i = 0; i < iterations; i++) {
                this.data.filter(filterFn);
            }
            const timeMs = this.getTime() - start;
            
            results.push({
                library: 'Nativo',
                operation: 'filter',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Lodash (se disponível)
        if (libraries.includes('lodash') && typeof _ !== 'undefined') {
            const start = this.getTime();
            for (let i = 0; i < iterations; i++) {
                _.filter(this.data, filterFn);
            }
            const timeMs = this.getTime() - start;
            
            results.push({
                library: 'Lodash',
                operation: 'filter',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Ramda (se disponível)
        if (libraries.includes('ramda') && typeof R !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                R.filter(filterFn, this.data);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Ramda',
                operation: 'filter',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        return this.calculateRelativeSpeed(results);
    }

    /**
     * Executa benchmark da operação REDUCE
     * @returns Array de resultados para operação REDUCE
     */
    private benchmarkReduce(): BenchmarkResult[] {
        const results: BenchmarkResult[] = [];
        const { iterations, libraries } = this.config;

        // Função de redução (soma)
        const reduceFn = (acc: number, val: number) => acc + val;
        const initialValue = 0;

        // Benchmark da implementação nativa
        if (libraries.includes('native')) {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                this.data.reduce(reduceFn, initialValue);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Nativo',
                operation: 'reduce',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Lodash (se disponível)
        if (libraries.includes('lodash') && typeof _ !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                _.reduce(this.data, reduceFn, initialValue);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Lodash',
                operation: 'reduce',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Ramda (se disponível)
        if (libraries.includes('ramda') && typeof R !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                R.reduce(reduceFn, initialValue, this.data);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Ramda',
                operation: 'reduce',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        return this.calculateRelativeSpeed(results);
    }

    /**
     * Executa benchmark da operação FIND
     * @returns Array de resultados para operação FIND
     */
    private benchmarkFind(): BenchmarkResult[] {
        const results: BenchmarkResult[] = [];
        const { iterations, libraries } = this.config;

        // Função de busca
        const findFn = (x: number) => x > 750;

        // Benchmark da implementação nativa
        if (libraries.includes('native')) {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                this.data.find(findFn);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Nativo',
                operation: 'find',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Lodash (se disponível)
        if (libraries.includes('lodash') && typeof _ !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                _.find(this.data, findFn);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Lodash',
                operation: 'find',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Ramda (se disponível)
        if (libraries.includes('ramda') && typeof R !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                R.find(findFn, this.data);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Ramda',
                operation: 'find',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        return this.calculateRelativeSpeed(results);
    }

    /**
     * Executa benchmark da operação SORT
     * @returns Array de resultados para operação SORT
     */
    private benchmarkSort(): BenchmarkResult[] {
        const results: BenchmarkResult[] = [];
        const { iterations, libraries } = this.config;

        // Função de ordenação
        const sortFn = (a: number, b: number) => a - b;

        // Benchmark da implementação nativa
        if (libraries.includes('native')) {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                // Criar cópia do array para não modificar o original
                [...this.data].sort(sortFn);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Nativo',
                operation: 'sort',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Lodash (se disponível)
        if (libraries.includes('lodash') && typeof _ !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                _.sortBy(this.data);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Lodash',
                operation: 'sort',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        // Benchmark do Ramda (se disponível)
        if (libraries.includes('ramda') && typeof R !== 'undefined') {
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                R.sort(sortFn, this.data);
            }
            const timeMs = performance.now() - start;
            
            results.push({
                library: 'Ramda',
                operation: 'sort',
                timeMs,
                relativeSpeed: 1,
                iterations,
                arraySize: this.data.length
            });
        }

        return this.calculateRelativeSpeed(results);
    }

    /**
     * Calcula a velocidade relativa entre os resultados
     * @param results Resultados com timeMs
     * @returns Resultados com relativeSpeed calculado
     */
    private calculateRelativeSpeed(results: BenchmarkResult[]): BenchmarkResult[] {
        if (results.length === 0) return results;

        // Encontrar o menor tempo
        const minTime = Math.min(...results.map(r => r.timeMs));

        // Calcular velocidade relativa
        return results.map(result => ({
            ...result,
            relativeSpeed: result.timeMs / minTime
        }));
    }

    /**
     * Executa todos os benchmarks configurados
     * @returns Array com todos os resultados
     */
    public runAllBenchmarks(): BenchmarkResult[] {
        const allResults: BenchmarkResult[] = [];
        const { operations } = this.config;

        // Executar benchmarks com base nas operações configuradas
        operations.forEach(operation => {
            switch (operation) {
                case 'map':
                    allResults.push(...this.benchmarkMap());
                    break;
                case 'filter':
                    allResults.push(...this.benchmarkFilter());
                    break;
                case 'reduce':
                    allResults.push(...this.benchmarkReduce());
                    break;
                case 'find':
                    allResults.push(...this.benchmarkFind());
                    break;
                case 'sort':
                    allResults.push(...this.benchmarkSort());
                    break;
                default:
                    console.warn(`Operação não suportada: ${operation}`);
            }
        });

        return allResults;
    }

    /**
     * Gera um resumo dos resultados dos benchmarks
     * @param results Resultados dos benchmarks
     * @returns Resumo analítico
     */
    public generateSummary(results: BenchmarkResult[]): BenchmarkSummary {
        // Encontrar o resultado mais rápido no geral
        const fastestOverall = results.reduce(
            (prev, current) => prev.timeMs < current.timeMs ? prev : current
        );

        // Calcular média por biblioteca
        const libraryTotals: Record<string, { total: number; count: number }> = {};
        results.forEach(result => {
            if (!libraryTotals[result.library]) {
                libraryTotals[result.library] = { total: 0, count: 0 };
            }
            libraryTotals[result.library].total += result.timeMs;
            libraryTotals[result.library].count++;
        });

        const averagesByLibrary: Record<string, number> = {};
        for (const library in libraryTotals) {
            averagesByLibrary[library] = libraryTotals[library].total / libraryTotals[library].count;
        }

        // Encontrar a biblioteca mais rápida por operação
        const fastestByOperation: Record<string, string> = {};
        const resultsByOperation = results.reduce(
            (acc, result) => {
                if (!acc[result.operation]) {
                    acc[result.operation] = [];
                }
                acc[result.operation].push(result);
                return acc;
            },
            {} as Record<string, BenchmarkResult[]>
        );

        for (const operation in resultsByOperation) {
            const fastest = resultsByOperation[operation].reduce(
                (prev, current) => prev.timeMs < current.timeMs ? prev : current
            );
            fastestByOperation[operation] = fastest.library;
        }

        return {
            results,
            fastestOverall: fastestOverall.library,
            averagesByLibrary,
            fastestByOperation
        };
    }
}

// 3. FUNÇÕES UTILITÁRIAS

/**
 * Formata os resultados dos benchmarks em uma string legível
 * @param results Resultados dos benchmarks
 * @returns String formatada com os resultados
 */
export function formatBenchmarkResults(results: BenchmarkResult[]): string {
    let output = '📊 RESULTADOS DOS BENCHMARKS\n';
    output += '═'.repeat(50) + '\n\n';

    // Agrupar resultados por operação
    const groupedByOperation = results.reduce(
        (acc, result) => {
            const op = result.operation;
            if (!acc[op]) {
                acc[op] = [];
            }
            acc[op].push(result);
            return acc;
        },
        {} as Record<string, BenchmarkResult[]>
    );

    // Processar cada operação
    for (const operation in groupedByOperation) {
        output += `Operação: ${operation.toUpperCase()}\n`;
        output += '─'.repeat(40) + '\n';

        // Ordenar por tempo (mais rápido primeiro)
        groupedByOperation[operation]
            .sort((a, b) => a.timeMs - b.timeMs)
            .forEach((result, index) => {
                const rank = index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉';
                const speedText = result.relativeSpeed === 1 
                    ? '(Mais rápido)' 
                    : `(${result.relativeSpeed.toFixed(2)}x mais lento)`;
                
                output += `${rank} ${result.library.padEnd(8)}: ${result.timeMs.toFixed(2)}ms ${speedText}\n`;
            });
        
        output += '\n';
    }

    return output;
}

/**
 * Exporta os resultados para formato JSON
 * @param results Resultados dos benchmarks
 * @returns String JSON formatada
 */
export function exportToJSON(results: BenchmarkResult[]): string {
    return JSON.stringify(results, null, 2);
}

/**
 * Analisa estatisticamente os resultados
 * @param results Resultados dos benchmarks
 * @returns Objeto com análise estatística
 */
export function analyzeResults(results: BenchmarkResult[]): {
    fastestByLibrary: Record<string, BenchmarkResult>,
    slowestByLibrary: Record<string, BenchmarkResult>,
    averageRelativeSpeed: Record<string, number>
} {
    const fastestByLibrary: Record<string, BenchmarkResult> = {};
    const slowestByLibrary: Record<string, BenchmarkResult> = {};
    const libraryStats: Record<string, { totalSpeed: number, count: number }> = {};

    results.forEach(result => {
        // Mais rápido por biblioteca
        if (!fastestByLibrary[result.library] || result.timeMs < fastestByLibrary[result.library].timeMs) {
            fastestByLibrary[result.library] = result;
        }

        // Mais lento por biblioteca
        if (!slowestByLibrary[result.library] || result.timeMs > slowestByLibrary[result.library].timeMs) {
            slowestByLibrary[result.library] = result;
        }

        // Estatísticas de velocidade relativa
        if (!libraryStats[result.library]) {
            libraryStats[result.library] = { totalSpeed: 0, count: 0 };
        }
        libraryStats[result.library].totalSpeed += result.relativeSpeed;
        libraryStats[result.library].count++;
    });

    const averageRelativeSpeed: Record<string, number> = {};
    for (const library in libraryStats) {
        averageRelativeSpeed[library] = libraryStats[library].totalSpeed / libraryStats[library].count;
    }

    return { fastestByLibrary, slowestByLibrary, averageRelativeSpeed };
}

// 4. DECLARAÇÕES DE AMBIENTE (para evitar erros TypeScript)
// Estas declarações permitem que o código compile sem erros mesmo quando
// Lodash e Ramda não estão instalados

declare global {
    // Declaração para Lodash (se estiver disponível)
    var _: any;
    
    // Declaração para Ramda (se estiver disponível)
    var R: any;
}

// 5. EXEMPLO DE USO PRÁTICO

/**
 * Função principal que demonstra o uso do sistema de benchmarks
 * Esta função é executada apenas se este arquivo for o ponto de entrada
 */
function main(): void {
    console.log('🚀 INICIANDO SISTEMA DE BENCHMARKS EM TYPESCRIPT PURO\n');
    
    // Configuração para teste apenas com JavaScript nativo
    const config = {
        arraySize: 1000,  // Array menor para demonstração rápida
        iterations: 10,   // Poucas iterações para demonstração
        operations: ['map', 'filter', 'reduce'] as OperationType[],
        libraries: ['native'] as ('native' | 'lodash' | 'ramda')[]  // Apenas nativo
    };

    console.log('⚙️  Configuração do benchmark:');
    console.log(`   • Tamanho do array: ${config.arraySize}`);
    console.log(`   • Iterações: ${config.iterations}`);
    console.log(`   • Operações: ${config.operations.join(', ')}`);
    console.log(`   • Bibliotecas: ${config.libraries.join(', ')}`);
    console.log();

    // Criar instância do benchmark suite
    const benchmarkSuite = new BenchmarkSuite(config);
    
    console.log('⏱️  Executando benchmarks...\n');
    
    // Executar todos os benchmarks
    const results = benchmarkSuite.runAllBenchmarks();
    
    // Formatar e exibir resultados
    console.log(formatBenchmarkResults(results));
    
    // Gerar resumo
    const summary = benchmarkSuite.generateSummary(results);
    
    console.log('📈 RESUMO DOS RESULTADOS:');
    console.log(`🏆 Mais rápido no geral: ${summary.fastestOverall}`);
    console.log('📊 Médias por biblioteca:', summary.averagesByLibrary);
    console.log('🚀 Mais rápido por operação:', summary.fastestByOperation);
    
    // Análise estatística
    const analysis = analyzeResults(results);
    console.log('\n📊 ANÁLISE ESTATÍSTICA:');
    console.log('📈 Velocidade relativa média:', analysis.averageRelativeSpeed);
    
    // Exportar para JSON (apenas para demonstração)
    const jsonExport = exportToJSON(results);
    console.log('\n💾 Exportação JSON disponível (primeiros 200 caracteres):');
    console.log(jsonExport.substring(0, 200) + '...');
    
    console.log('\n✅ Benchmark concluído com sucesso!');
    console.log('\n💡 DICA: Para testar com Lodash e Ramda, instale as bibliotecas:');
    console.log('   npm install lodash @types/lodash ramda @types/ramda');
    console.log('\n🔧 E adicione ao array de libraries na configuração:');
    console.log("   libraries: ['native', 'lodash', 'ramda']");
}

// 6. EXECUÇÃO AUTOMÁTICA (apenas se este arquivo for executado diretamente)
// Esta verificação permite que o arquivo seja usado como módulo ou executado diretamente

if (typeof require !== 'undefined' && require.main === module) {
    // Estamos no Node.js e este arquivo está sendo executado diretamente
    main();
} else if (typeof window !== 'undefined') {
    // Estamos no navegador
    console.log('🌐 Sistema de benchmarks carregado no navegador');
    console.log('📝 Use as funções exportadas para executar benchmarks');
}

// 7. EXPORTAÇÕES PRINCIPAIS

export {
    BenchmarkSuite,
    BenchmarkResult,
    BenchmarkConfig,
    BenchmarkSummary,
    OperationType,
    formatBenchmarkResults,
    exportToJSON,
    analyzeResults,
    main
};

// ============================================================================
// FIM DO SISTEMA DE BENCHMARKS
// ============================================================================