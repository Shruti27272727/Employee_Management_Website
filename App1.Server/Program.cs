using App1.Server.Context;
using App1.Server.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Diagnostic: fail fast if the service collection is already frozen
if (builder.Services.IsReadOnly)
{
    // Dump a stack trace to help find who froze the collection
    var trace = Environment.StackTrace ?? "no stacktrace";
    Console.Error.WriteLine("ERROR: IServiceCollection is read-only at startup. Stack trace:\n" + trace);
    throw new InvalidOperationException("IServiceCollection is read-only at startup. Check for premature Build()/BuildServiceProvider() calls.");
}

// Controllers with NewtonsoftJson and case-insensitive properties
builder.Services.AddControllers()
    .AddNewtonsoftJson(options =>
    {
        options.SerializerSettings.ReferenceLoopHandling = Newtonsoft.Json.ReferenceLoopHandling.Ignore;
    });


// EF Core DbContext
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContextPool<TrainingEdotContext>(options =>
    options.UseSqlServer(connectionString)
);

// Services
builder.Services.AddScoped<IUserFamilyService, UserFamilyService>();

builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IDepartmentService, DepartmentService>();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactDev", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowReactDev");

// Middleware

app.UseHttpsRedirection();
app.UseAuthorization();

app.MapControllers();

app.Run();
