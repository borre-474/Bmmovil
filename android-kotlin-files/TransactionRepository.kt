package com.billeteravirtual.app.features.transactions.domain.repository

import com.billeteravirtual.app.features.transactions.domain.models.Transaction

/**
 * Contrato (Interface) del repositorio de transacciones.
 *
 * Esta interface pertenece a la capa DOMAIN, por lo que:
 * - No conoce implementaciones concretas (Retrofit, Room, etc.)
 * - Define QUÉ se debe hacer, no CÓMO
 * - Será implementada en la capa DATA
 *
 * Principio de Inversión de Dependencias:
 * Domain (capa interna) define la interface
 * Data (capa externa) la implementa
 */
interface TransactionRepository {

    /**
     * Obtiene todas las transacciones del usuario actual
     * @return Result con lista de transacciones o error
     */
    suspend fun getTransactions(): Result<List<Transaction>>

    /**
     * Obtiene una transacción por su ID
     * @param id Identificador único de la transacción
     * @return Result con la transacción o error
     */
    suspend fun getTransactionById(id: String): Result<Transaction>

    /**
     * Agrega una nueva transacción
     * @param transaction Transacción a agregar
     * @return Result con la transacción creada (con ID asignado) o error
     */
    suspend fun addTransaction(transaction: Transaction): Result<Transaction>

    /**
     * Actualiza una transacción existente
     * @param transaction Transacción con datos actualizados
     * @return Result con éxito o error
     */
    suspend fun updateTransaction(transaction: Transaction): Result<Unit>

    /**
     * Elimina una transacción
     * @param id ID de la transacción a eliminar
     * @return Result con éxito o error
     */
    suspend fun deleteTransaction(id: String): Result<Unit>
}
