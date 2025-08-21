<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotificationController extends Controller
{
    public function send(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|integer',
            'message' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Here you would dispatch a notification event, store in DB, or send via email/SMS/etc.
        // For now, just return a success response.
        return response()->json([
            'message' => 'Notification sent',
            'data' => $request->only(['user_id', 'message'])
        ], 200);
    }
}
