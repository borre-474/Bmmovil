package com.billeteravirtual.app.features.transactions.data.remote

import retrofit2.http.*
import javax.inject.Inject

/**
 * Data Source para transacciones - Capa de acceso a API REST.
 *
 * Responsabilidades:
 * - Definir endpoints de la API
 * - Realizar llamadas HTTP usando Retrofit
 * - Retornar DTOs (no modelos de dominio)
 *
 * Esta clase NO conoce el modelo de dominio Transaction.
 * Solo trabaja con TransactionDto para comunicarse con el backend.
 *
 * @param api Instancia de Retrofit API (inyectada por Hilt)
 */
class TransactionDataSource @Inject constructor(
    private val api: TransactionApi
) {
    /**
     * Obtiene todas las transacciones del usuario actual
     */
    suspend fun fetchTransactions(): List<TransactionDto> {
        return api.getTransactions()
    }

    /**
     * Obtiene una transacción por ID
     */
    suspend fun fetchTransactionById(id: String): TransactionDto {
        return api.getTransactionById(id)
    }

    /**
     * Crea una nueva transacción
     */
    suspend fun createTransaction(dto: TransactionDto): TransactionDto {
        return api.createTransaction(dto)
    }

    /**
     * Actualiza una transacción existente
     */
    suspend fun updateTransaction(id: String, dto: TransactionDto) {
        api.updateTransaction(id, dto)
    }

    /**
     * Elimina una transacción
     */
    suspend fun deleteTransaction(id: String) {
        api.deleteTransaction(id)
    }
}

/**
 * Interface de Retrofit para los endpoints de transacciones
 */
interface TransactionApi {

    @GET("transactions")
    suspend fun getTransactions(): List<TransactionDto>

    @GET("transactions/{id}")
    suspend fun getTransactionById(@Path("id") id: String): TransactionDto

    @POST("transactions")
    suspend fun createTransaction(@Body transaction: TransactionDto): TransactionDto

    @PUT("transactions/{id}")
    suspend fun updateTransaction(
        @Path("id") id: String,
        @Body transaction: TransactionDto
    )

    @DELETE("transactions/{id}")
    suspend fun deleteTransaction(@Path("id") id: String)
}
