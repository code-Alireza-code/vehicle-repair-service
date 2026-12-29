namespace Common;

public sealed record Result(bool Succeeded, Error? Error)
{
  public static Result Success() => new(true, null);

  public static Result Failure(Error error) => new(false, error);
}

public sealed record Result<T>(bool Succeeded, T? Value, Error? Error)
{
  public static Result<T> Success(T value) => new(true, value, null);

  public static Result<T> Failure(Error error) => new(false, default, error);
}
