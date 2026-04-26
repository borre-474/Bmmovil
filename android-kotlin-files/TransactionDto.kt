package com.billeteravirtual.app.features.transactions.data.remote

import kotlinx.serialization.Serializable

/**
 * Data Transfer Object (DTO) para transacciones.
 *
 * Este objeto representa la estructura JSON que viene del backend NoSQL.
 *
 * Diferencias con el modelo de dominio (Transaction):
 * - Usa tipos primitivos (String, Double, Long)
 * - No tiene lógica de negocio
 * - Está anotado para serialización JSON
 * - Usa timestamp en lugar de Date
 *
 * Ejemplo de JSON:
 * {
 *   "id": "txn_12345",
 *   "amount": 1500.50,
 *   "type": "INGRESO",
 *   "category": "Salario",
 *   "description": "Pago mensual",
 *   "timestamp": 1714089600000,
 *   "userId": "user_abc"
 * }
 */
@Serializable
data class TransactionDto(
    val id: String,
    val amount: Double,
    val type: String,           // "INGRESO" o "GASTO"
    val category: String,
    val description: String,
    val timestamp: Long,         // Unix timestamp en milisegundos
    val userId: String
)
