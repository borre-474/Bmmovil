package com.billeteravirtual.app.features.transactions.domain.usecases

import com.billeteravirtual.app.features.transactions.domain.models.Transaction
import com.billeteravirtual.app.features.transactions.domain.repository.TransactionRepository
import javax.inject.Inject

/**
 * Caso de uso para agregar una nueva transacción.
 *
 * Responsabilidades:
 * - Validar datos de entrada
 * - Aplicar reglas de negocio
 * - Delegar al repositorio la persistencia
 *
 * @param repository Repositorio de transacciones (inyectado por Hilt)
 */
class AddTransactionUseCase @Inject constructor(
    private val repository: TransactionRepository
) {
    /**
     * Agrega una nueva transacción después de validarla
     * @param transaction Transacción a agregar
     * @return Result con la transacción creada o error de validación
     */
    suspend operator fun invoke(transaction: Transaction): Result<Transaction> {
        // Validación: Monto debe ser mayor a 0
        if (transaction.amount <= 0) {
            return Result.failure(
                IllegalArgumentException("El monto debe ser mayor a 0")
            )
        }

        // Validación: Descripción no puede estar vacía
        if (transaction.description.isBlank()) {
            return Result.failure(
                IllegalArgumentException("La descripción no puede estar vacía")
            )
        }

        // Validación: Categoría debe existir
        if (transaction.category.isBlank()) {
            return Result.failure(
                IllegalArgumentException("Debe seleccionar una categoría")
            )
        }

        // Si pasa todas las validaciones, delegar al repositorio
        return repository.addTransaction(transaction)
    }

    /**
     * Versión alternativa que crea la transacción desde parámetros individuales
     */
    suspend fun addTransaction(
        amount: Double,
        type: com.billeteravirtual.app.features.transactions.domain.models.TransactionType,
        category: String,
        description: String,
        userId: String
    ): Result<Transaction> {
        val transaction = Transaction(
            id = "", // El backend asignará el ID
            amount = amount,
            type = type,
            category = category,
            description = description,
            date = java.util.Date(),
            userId = userId
        )
        return invoke(transaction)
    }
}
