<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TenantController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\ReminderController;

// Auth routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Tenant routes
Route::get('/tenants', [TenantController::class, 'index']); 
Route::post('/tenants', [TenantController::class, 'store']);  
Route::get('/tenants/{id}', [TenantController::class, 'show']); 
Route::put('/tenants/{id}', [TenantController::class, 'update']); 
Route::delete('/tenants/{id}', [TenantController::class, 'destroy']); 
Route::post('/tenants/approve/{id}', [TenantController::class, 'approve']);
Route::post('/tenants/reject/{id}', [TenantController::class, 'reject']);

// Room routes (public)
Route::get('/rooms', [RoomController::class, 'index']);
Route::post('/rooms', [RoomController::class, 'store']);
Route::put('/rooms/{id}', [RoomController::class, 'update']);
Route::delete('/rooms/{id}', [RoomController::class, 'destroy']);

// Other resources
Route::apiResource('reports', ReportController::class);
Route::apiResource('reminders', ReminderController::class);

Route::get('/payments', [PaymentController::class, 'index']);
Route::post('/payments', [PaymentController::class, 'store']);
Route::patch('/payments/{id}', [PaymentController::class, 'updateStatus']);
Route::delete('/payments/{id}', [PaymentController::class, 'destroy']);
