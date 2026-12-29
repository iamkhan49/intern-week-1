<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreComplaintRequest;
use App\Http\Requests\UpdateComplaintRequest;
use App\Models\Complaint;
use Illuminate\Http\JsonResponse;

class ComplaintController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Complaint::with('facility')->latest()->paginate(15));
    }
    public function store(StoreComplaintRequest $request): JsonResponse
    {
        // validated() returns only fields that passed the form-request rules.
        return response()->json(Complaint::create($request->validated()), 201);
    }
    public function show(Complaint $complaint): JsonResponse
    {
        return response()->json($complaint);
    }
    public function update(UpdateComplaintRequest $request, Complaint $complaint): JsonResponse
    {
        $complaint->update($request->validated());
        return response()->json($complaint);
    }
    public function destroy(Complaint $complaint): JsonResponse
    {
        $complaint->delete();
        return response()->json(['message' => 'Complaint deleted']);
    }
}
