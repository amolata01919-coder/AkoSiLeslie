<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            if (!Schema::hasColumn('rooms', 'room_type')) {
                $table->enum('room_type', ['sbed_spacer', 'private'])->default('single')->after('room_number');
            }
            if (!Schema::hasColumn('rooms', 'capacity')) {
                $table->integer('capacity')->default(1)->after('room_type');
            }
            if (!Schema::hasColumn('rooms', 'bed_price')) {
                $table->decimal('bed_price', 10, 2)->default(1000)->after('capacity');
            }
            if (!Schema::hasColumn('rooms', 'is_available')) {
                $table->boolean('is_available')->default(true)->after('bed_price');
            }
        });
    }

    public function down(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            if (Schema::hasColumn('rooms', 'room_type')) $table->dropColumn('room_type');
            if (Schema::hasColumn('rooms', 'capacity')) $table->dropColumn('capacity');
            if (Schema::hasColumn('rooms', 'bed_price')) $table->dropColumn('bed_price');
            if (Schema::hasColumn('rooms', 'is_available')) $table->dropColumn('is_available');
        });
    }
};
