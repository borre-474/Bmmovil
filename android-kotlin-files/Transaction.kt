package com.billeteravirtual.app.features.transactions.domain.models

import java.util.Date

/**
 * Modelo de dominio puro para una transacción financiera.
 * Sin dependencias de Android ni frameworks externos.
 */
data class Transaction(
    val id: String,
    val amount: Double,
    val type: TransactionType,
    val category: String,
    val description: String,
    val date: Date,
    val userId: String
) {
    /**
     * Indica si esta transacción suma al balance
     */
    fun isIncome(): Boolean = type == TransactionType.INGRESO

    /**
     * Indica si esta transacción resta del balance
     */
    fun isExpense(): Boolean = type == TransactionType.GASTO

    /**
     * Retorna el monto con signo según el tipo
     * Ingresos: +amount
     * Gastos: -amount
     */
    fun getSignedAmount(): Double {
        return when (type) {
            TransactionType.INGRESO -> amount
            TransactionType.GASTO -> -amount
        }
    }
}
