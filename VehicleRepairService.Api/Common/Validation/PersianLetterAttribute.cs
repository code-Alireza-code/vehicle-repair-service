using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;

namespace Common.Validation;

public sealed partial class PersianLetterAttribute : ValidationAttribute
{
  private const string Pattern = @"^[آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی]$";

  public PersianLetterAttribute()
    : base("The field must contain exactly one Persian letter.") { }

  public override bool IsValid(object? value)
  {
    if (value is not string text)
      return false;

    return MyRegex.IsMatch(text);
  }

  [GeneratedRegex(Pattern)]
  private static partial Regex MyRegex { get; }
}
