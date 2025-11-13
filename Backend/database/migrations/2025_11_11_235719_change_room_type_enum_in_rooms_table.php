<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Change the room_type enum values
        Schema::table('rooms', function (Blueprint $table) {
            $table->enum('room_type', ['bed_spacer', 'private', 'double_deck'])->change();
        });
    }

    public function down(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            $table->enum('room_type', ['double_deck', 'single', 'private'])->change();
        });
    }
};

