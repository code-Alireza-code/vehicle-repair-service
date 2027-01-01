using Extensions;
using Features.Appointments;
using Features.Auth;
using Features.Customers;
using Features.Services;
using Features.VehicleModels;
using Features.Vehicles;
using Infrastructure.Identity;

var builder = WebApplication.CreateBuilder(args);

builder
  .Services.AddDatabase(builder.Configuration)
  .AddIdentityConfiguration()
  .AddValidation()
  .AddExceptionHandling()
  .AddCorsConfiguration(builder.Configuration)
  .AddOpenApiConfiguration()
  .AddAuthenticationConfiguration(builder.Configuration)
  .AddRateLimiterConfiguration()
  .AddVehicleModelsServices()
  .AddVehicleServices()
  .AddServiceServices()
  .AddAppointmentServices()
  .AddCustomerServices();

// Register application services :

var app = builder.Build();

// seed admin user
await IdentitySeeder.SeedAsync(app.Services, app.Configuration);

app.UseGlobalExceptionHandler();
app.UseCorsConfiguration();

app.UseAuthentication();
app.UseRateLimiter();
app.UseAuthorization();

app.UseOpenApiConfiguration();

//# Routes :

app.MapAuthEndpoints()
  .MapVehicleModelEndpoints()
  .MapVehicleEndpoints()
  .MapServiceEndpoints()
  .MapAppointmentEndpoints()
  .MapCustomerEndpoints();

app.Run();
