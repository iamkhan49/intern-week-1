<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreInspectionRequest;
use App\Http\Requests\UpdateInspectionRequest;
use App\Models\Inspection;
use Illuminate\Http\JsonResponse;

class InspectionController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Inspection::with('facility')->latest()->paginate(15));
    }
    public function store(StoreInspectionRequest $request): JsonResponse
    {
        // validated() returns only fields that passed the form-request rules.
        return response()->json(Inspection::create($request->validated()), 201);
    }
    public function show(Inspection $inspection): JsonResponse
    {
        return response()->json($inspection);
    }
    public function update(UpdateInspectionRequest $request, Inspection $inspection): JsonResponse
    {
        $inspection->update($request->validated());
        return response()->json($inspection);
    }
    public function destroy(Inspection $inspection): JsonResponse
    {
        $inspection->delete();
        return response()->json(['message' => 'Inspection deleted']);
    }
}
