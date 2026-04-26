package com.billeteravirtual.app.features.transactions.domain.models

/**
 * Enum que representa el tipo de transacción financiera.
 *
 * @property INGRESO Entrada de dinero (suma al balance)
 * @property GASTO Salida de dinero (resta del balance)
 */
enum class TransactionType {
    INGRESO,
    GASTO;

    /**
     * Retorna el factor multiplicador para cálculos de balance
     * INGRESO: +1
     * GASTO: -1
     */
    fun getMultiplier(): Int {
        return when (this) {
            INGRESO -> 1
            GASTO -> -1
        }
    }

    /**
     * Nombre legible para UI
     */
    fun getDisplayName(): String {
        return when (this) {
            INGRESO -> "Ingreso"
            GASTO -> "Gasto"
        }
    }
}
