package com.billeteravirtual.app.features.transactions.data.repository

import com.billeteravirtual.app.features.transactions.data.remote.TransactionDataSource
import com.billeteravirtual.app.features.transactions.data.remote.TransactionDto
import com.billeteravirtual.app.features.transactions.domain.models.Transaction
import com.billeteravirtual.app.features.transactions.domain.models.TransactionType
import com.billeteravirtual.app.features.transactions.domain.repository.TransactionRepository
import java.util.Date
import javax.inject.Inject

/**
 * Implementación concreta del TransactionRepository.
 *
 * Responsabilidades:
 * - Implementar la interface definida en DOMAIN
 * - Coordinar entre fuentes de datos (Remote API, Local Cache, etc.)
 * - Mapear DTOs (Data Transfer Objects) a modelos de dominio
 * - Manejar errores de red/persistencia
 *
 * Esta clase pertenece a la capa DATA, por lo que:
 * - Conoce detalles de implementación (Retrofit, DTOs, etc.)
 * - Implementa la interface de DOMAIN
 * - Es inyectada por Hilt como implementación de TransactionRepository
 *
 * @param transactionDataSource Fuente de datos remota (API REST)
 */
class TransactionRepositoryImpl @Inject constructor(
    private val transactionDataSource: TransactionDataSource
) : TransactionRepository {

    /**
     * Obtiene transacciones desde la API
     */
    override suspend fun getTransactions(): Result<List<Transaction>> {
        return try {
            val dtos = transactionDataSource.fetchTransactions()
            val transactions = dtos.map { it.toDomainModel() }
            Result.success(transactions)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Obtiene una transacción específica por ID
     */
    override suspend fun getTransactionById(id: String): Result<Transaction> {
        return try {
            val dto = transactionDataSource.fetchTransactionById(id)
            Result.success(dto.toDomainModel())
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Agrega una nueva transacción
     */
    override suspend fun addTransaction(transaction: Transaction): Result<Transaction> {
        return try {
            val dto = transaction.toDto()
            val createdDto = transactionDataSource.createTransaction(dto)
            Result.success(createdDto.toDomainModel())
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Actualiza una transacción existente
     */
    override suspend fun updateTransaction(transaction: Transaction): Result<Unit> {
        return try {
            val dto = transaction.toDto()
            transactionDataSource.updateTransaction(transaction.id, dto)
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Elimina una transacción
     */
    override suspend fun deleteTransaction(id: String): Result<Unit> {
        return try {
            transactionDataSource.deleteTransaction(id)
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    // ==================== MAPPERS ====================

    /**
     * Extensión para convertir DTO a modelo de dominio
     */
    private fun TransactionDto.toDomainModel(): Transaction {
        return Transaction(
            id = this.id,
            amount = this.amount,
            type = TransactionType.valueOf(this.type),
            category = this.category,
            description = this.description,
            date = Date(this.timestamp),
            userId = this.userId
        )
    }

    /**
     * Extensión para convertir modelo de dominio a DTO
     */
    private fun Transaction.toDto(): TransactionDto {
        return TransactionDto(
            id = this.id,
            amount = this.amount,
            type = this.type.name,
            category = this.category,
            description = this.description,
            timestamp = this.date.time,
            userId = this.userId
        )
    }
}
