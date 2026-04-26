package com.billeteravirtual.app.features.transactions.domain.usecases

import com.billeteravirtual.app.features.transactions.domain.models.Transaction
import com.billeteravirtual.app.features.transactions.domain.repository.TransactionRepository
import javax.inject.Inject

/**
 * Caso de uso para obtener la lista de transacciones del usuario.
 *
 * Responsabilidad única: Obtener transacciones desde el repositorio.
 * Puede agregar lógica adicional como:
 * - Ordenamiento por fecha
 * - Filtrado por rango de fechas
 * - Aplicación de reglas de negocio
 *
 * @param repository Repositorio de transacciones (inyectado por Hilt)
 */
class GetTransactionsUseCase @Inject constructor(
    private val repository: TransactionRepository
) {
    /**
     * Ejecuta el caso de uso
     * @return Result con lista de transacciones ordenadas por fecha descendente
     */
    suspend operator fun invoke(): Result<List<Transaction>> {
        return repository.getTransactions()
            .map { transactions ->
                // Lógica de negocio: ordenar por fecha más reciente primero
                transactions.sortedByDescending { it.date }
            }
    }

    /**
     * Sobrecarga para obtener transacciones por rango de fechas
     * @param startDate Fecha inicial
     * @param endDate Fecha final
     * @return Lista filtrada de transacciones
     */
    suspend operator fun invoke(startDate: Long, endDate: Long): Result<List<Transaction>> {
        return repository.getTransactions()
            .map { transactions ->
                transactions.filter {
                    it.date.time in startDate..endDate
                }.sortedByDescending { it.date }
            }
    }
}
