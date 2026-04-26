package com.billeteravirtual.app.features.transactions.presentation.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.billeteravirtual.app.features.transactions.domain.models.Transaction
import com.billeteravirtual.app.features.transactions.domain.models.TransactionType
import com.billeteravirtual.app.features.transactions.domain.usecases.GetTransactionsUseCase
import com.billeteravirtual.app.features.transactions.domain.usecases.AddTransactionUseCase
import com.billeteravirtual.app.features.transactions.domain.usecases.CalculateBalanceUseCase
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

/**
 * ⭐ ViewModel para la gestión de transacciones.
 *
 * PATRÓN MVVM:
 * - View (Compose) observa los StateFlows
 * - ViewModel maneja la lógica de presentación
 * - Delega lógica de negocio a los Use Cases
 *
 * INYECCIÓN DE DEPENDENCIAS (Hilt):
 * Los 3 Use Cases son inyectados automáticamente por el constructor.
 *
 * @param getTransactionsUseCase Caso de uso para obtener transacciones
 * @param addTransactionUseCase Caso de uso para agregar transacción
 * @param calculateBalanceUseCase Caso de uso para calcular balance
 */
@HiltViewModel
class TransactionViewModel @Inject constructor(
    private val getTransactionsUseCase: GetTransactionsUseCase,
    private val addTransactionUseCase: AddTransactionUseCase,
    private val calculateBalanceUseCase: CalculateBalanceUseCase
) : ViewModel() {

    // ==================== STATE ====================

    /**
     * Lista de transacciones (StateFlow reactivo)
     */
    private val _transactions = MutableStateFlow<List<Transaction>>(emptyList())
    val transactions: StateFlow<List<Transaction>> = _transactions.asStateFlow()

    /**
     * Balance total calculado
     */
    private val _balance = MutableStateFlow(0.0)
    val balance: StateFlow<Double> = _balance.asStateFlow()

    /**
     * Balance detallado (ingresos, gastos)
     */
    private val _detailedBalance = MutableStateFlow(Pair(0.0, 0.0))
    val detailedBalance: StateFlow<Pair<Double, Double>> = _detailedBalance.asStateFlow()

    /**
     * Estado de carga
     */
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    /**
     * Mensaje de error
     */
    private val _errorMessage = MutableStateFlow<String?>(null)
    val errorMessage: StateFlow<String?> = _errorMessage.asStateFlow()

    /**
     * Indica si se agregó una transacción exitosamente
     */
    private val _transactionAdded = MutableStateFlow(false)
    val transactionAdded: StateFlow<Boolean> = _transactionAdded.asStateFlow()

    // ==================== INIT ====================

    init {
        // Cargar transacciones al inicializar el ViewModel
        loadTransactions()
    }

    // ==================== PUBLIC METHODS ====================

    /**
     * Carga todas las transacciones del usuario
     */
    fun loadTransactions() {
        viewModelScope.launch {
            _isLoading.value = true
            _errorMessage.value = null

            getTransactionsUseCase()
                .onSuccess { transactionList ->
                    _transactions.value = transactionList
                    updateBalance(transactionList)
                    _isLoading.value = false
                }
                .onFailure { error ->
                    _errorMessage.value = error.message ?: "Error al cargar transacciones"
                    _isLoading.value = false
                }
        }
    }

    /**
     * Agrega una nueva transacción
     * @param amount Monto
     * @param type Tipo (INGRESO/GASTO)
     * @param category Categoría
     * @param description Descripción
     */
    fun addTransaction(
        amount: Double,
        type: TransactionType,
        category: String,
        description: String,
        userId: String
    ) {
        viewModelScope.launch {
            _isLoading.value = true
            _errorMessage.value = null
            _transactionAdded.value = false

            addTransactionUseCase.addTransaction(
                amount = amount,
                type = type,
                category = category,
                description = description,
                userId = userId
            )
                .onSuccess {
                    _transactionAdded.value = true
                    // Recargar lista de transacciones
                    loadTransactions()
                }
                .onFailure { error ->
                    _errorMessage.value = error.message ?: "Error al agregar transacción"
                    _isLoading.value = false
                }
        }
    }

    /**
     * Filtra transacciones por rango de fechas
     * @param startDate Fecha inicio (timestamp)
     * @param endDate Fecha fin (timestamp)
     */
    fun filterByDateRange(startDate: Long, endDate: Long) {
        viewModelScope.launch {
            _isLoading.value = true

            getTransactionsUseCase(startDate, endDate)
                .onSuccess { filteredList ->
                    _transactions.value = filteredList
                    updateBalance(filteredList)
                    _isLoading.value = false
                }
                .onFailure { error ->
                    _errorMessage.value = error.message
                    _isLoading.value = false
                }
        }
    }

    /**
     * Limpia el mensaje de error
     */
    fun clearError() {
        _errorMessage.value = null
    }

    /**
     * Resetea el flag de transacción agregada
     */
    fun resetTransactionAdded() {
        _transactionAdded.value = false
    }

    // ==================== PRIVATE METHODS ====================

    /**
     * Actualiza el balance usando el CalculateBalanceUseCase
     * @param transactions Lista de transacciones
     */
    private fun updateBalance(transactions: List<Transaction>) {
        // Calcular balance total
        _balance.value = calculateBalanceUseCase(transactions)

        // Calcular balance detallado (ingresos, gastos)
        _detailedBalance.value = calculateBalanceUseCase.calculateDetailedBalance(transactions)
    }
}
