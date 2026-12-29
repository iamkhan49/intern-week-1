<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreFacilityRequest;
use App\Http\Requests\UpdateFacilityRequest;
use App\Models\Facility;
use Illuminate\Http\JsonResponse;

class FacilityController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Facility::with(['inspections','complaints'])->latest()->paginate(15));
    }
    public function store(StoreFacilityRequest $request): JsonResponse
    {
        // validated() returns only fields that passed the form-request rules.
        return response()->json(Facility::create($request->validated()), 201);
    }
    public function show(Facility $facility): JsonResponse
    {
        return response()->json($facility);
    }
    public function update(UpdateFacilityRequest $request, Facility $facility): JsonResponse
    {
        $facility->update($request->validated());
        return response()->json($facility);
    }
    public function destroy(Facility $facility): JsonResponse
    {
        $facility->delete();
        return response()->json(['message' => 'Facility deleted']);
    }
}
