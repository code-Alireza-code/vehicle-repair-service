using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VehicleRepairService.Api.Data.Migrations;

/// <inheritdoc />
public partial class _20261215080134_SplitVehicleLicensePlate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "LicensePlate",
            table: "Vehicles");

        migrationBuilder.AddColumn<string>(
            name: "LicensePlateFirstPart",
            table: "Vehicles",
            type: "char(2)",
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "LicensePlateLetter",
            table: "Vehicles",
            type: "nvarchar(1)",
            maxLength: 1,
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "LicensePlateRegionCode",
            table: "Vehicles",
            type: "char(2)",
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "LicensePlateSecondPart",
            table: "Vehicles",
            type: "char(3)",
            nullable: false,
            defaultValue: "");

        migrationBuilder.CreateIndex(
            name: "IX_Vehicles_LicensePlateFirstPart_LicensePlateLetter_LicensePlateSecondPart_LicensePlateRegionCode",
            table: "Vehicles",
            columns: new[] { "LicensePlateFirstPart", "LicensePlateLetter", "LicensePlateSecondPart", "LicensePlateRegionCode" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_VehicleModels_Name",
            table: "VehicleModels",
            column: "Name",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Vehicles_LicensePlateFirstPart_LicensePlateLetter_LicensePlateSecondPart_LicensePlateRegionCode",
            table: "Vehicles");

        migrationBuilder.DropIndex(
            name: "IX_VehicleModels_Name",
            table: "VehicleModels");

        migrationBuilder.DropColumn(
            name: "LicensePlateFirstPart",
            table: "Vehicles");

        migrationBuilder.DropColumn(
            name: "LicensePlateLetter",
            table: "Vehicles");

        migrationBuilder.DropColumn(
            name: "LicensePlateRegionCode",
            table: "Vehicles");

        migrationBuilder.DropColumn(
            name: "LicensePlateSecondPart",
            table: "Vehicles");

        migrationBuilder.AddColumn<string>(
            name: "LicensePlate",
            table: "Vehicles",
            type: "nvarchar(20)",
            maxLength: 20,
            nullable: false,
            defaultValue: "");
    }
}
