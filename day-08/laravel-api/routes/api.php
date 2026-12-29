<?php
use App\Http\Controllers\Api\ComplaintController;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\InspectionController;
use Illuminate\Support\Facades\Route;

// In a Laravel app these routes are automatically prefixed with /api.
// apiResource creates index, store, show, update and destroy routes.
Route::apiResource('facilities', FacilityController::class);
Route::apiResource('inspections', InspectionController::class);
Route::apiResource('complaints', ComplaintController::class);
