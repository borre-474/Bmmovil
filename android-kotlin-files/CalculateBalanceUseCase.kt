package com.billeteravirtual.app.features.transactions.domain.usecases

import com.billeteravirtual.app.features.transactions.domain.models.Transaction
import com.billeteravirtual.app.features.transactions.domain.models.TransactionType
import javax.inject.Inject

/**
 * ⭐ Caso de uso para calcular el balance total del usuario.
 *
 * LÓGICA DE NEGOCIO:
 * Balance = Suma de INGRESOS - Suma de GASTOS
 *
 * Este es un ejemplo perfecto de lógica de negocio en la capa DOMAIN:
 * - No depende de frameworks (Android, Retrofit, etc.)
 * - Es fácilmente testeable
 * - Contiene reglas de negocio puras
 *
 * @constructor No necesita repositorio, opera solo sobre datos en memoria
 */
class CalculateBalanceUseCase @Inject constructor() {

    /**
     * Calcula el balance total desde una lista de transacciones
     * @param transactions Lista de todas las transacciones
     * @return Balance total (puede ser negativo si hay más gastos que ingresos)
     */
    operator fun invoke(transactions: List<Transaction>): Double {
        return transactions.sumOf { transaction ->
            transaction.getSignedAmount()
        }
    }

    /**
     * Calcula el balance separado (ingresos totales y gastos totales)
     * @param transactions Lista de transacciones
     * @return Par con (totalIngresos, totalGastos)
     */
    fun calculateDetailedBalance(transactions: List<Transaction>): Pair<Double, Double> {
        val totalIngresos = transactions
            .filter { it.type == TransactionType.INGRESO }
            .sumOf { it.amount }

        val totalGastos = transactions
            .filter { it.type == TransactionType.GASTO }
            .sumOf { it.amount }

        return Pair(totalIngresos, totalGastos)
    }

    /**
     * Calcula el balance de un periodo específico
     * @param transactions Lista completa de transacciones
     * @param startDate Fecha de inicio (timestamp)
     * @param endDate Fecha de fin (timestamp)
     * @return Balance del periodo
     */
    fun calculatePeriodBalance(
        transactions: List<Transaction>,
        startDate: Long,
        endDate: Long
    ): Double {
        return transactions
            .filter { it.date.time in startDate..endDate }
            .sumOf { it.getSignedAmount() }
    }

    /**
     * Calcula el balance por categoría
     * @param transactions Lista de transacciones
     * @return Mapa con categoría -> balance
     */
    fun calculateBalanceByCategory(transactions: List<Transaction>): Map<String, Double> {
        return transactions
            .groupBy { it.category }
            .mapValues { (_, txs) ->
                txs.sumOf { it.getSignedAmount() }
            }
    }
}
