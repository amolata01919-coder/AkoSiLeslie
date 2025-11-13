<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::table('tenants', function (Blueprint $table) {
        $table->dropForeign(['room_id']);
        $table->dropColumn('room_id');
        $table->string('room_number')->nullable()->after('contact_number');
    });
}

public function down()
{
    Schema::table('tenants', function (Blueprint $table) {
        $table->unsignedBigInteger('room_id')->nullable()->after('contact_number');
        $table->foreign('room_id')->references('id')->on('rooms')->onDelete('cascade');
        $table->dropColumn('room_number');
    });
}
};