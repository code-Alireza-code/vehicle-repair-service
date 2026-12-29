using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace Infrastructure.ExceptionHandling;

public class GlobalExceptionHandler(
  ILogger<GlobalExceptionHandler> logger,
  IProblemDetailsService problemDetailsService
) : IExceptionHandler
{
  public async ValueTask<bool> TryHandleAsync(
    HttpContext httpContext,
    Exception exception,
    CancellationToken cancellationToken
  )
  {
    if (exception is BadHttpRequestException badRequestException)
    {
      await Results
        .Problem(
          statusCode: badRequestException.StatusCode,
          title: "Bad request",
          detail: "The server could not process the request."
        )
        .ExecuteAsync(httpContext);

      return true;
    }

    logger.LogError(exception, "An unhandled exception occurred while processing the request.");

    httpContext.Response.StatusCode = StatusCodes.Status500InternalServerError;

    return await problemDetailsService.TryWriteAsync(
      new ProblemDetailsContext
      {
        HttpContext = httpContext,
        ProblemDetails = new ProblemDetails
        {
          Status = StatusCodes.Status500InternalServerError,
          Title = "An Unexpected error occurred.",
          Instance = httpContext.Request.Path,
        },
      }
    );
  }
}
