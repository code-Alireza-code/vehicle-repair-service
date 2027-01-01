using System.ComponentModel.DataAnnotations;

namespace Common.Validation;

public sealed class AsciiAttribute : ValidationAttribute
{
    public AsciiAttribute()
        : base("The field must contain ASCII characters only.") { }

    public override bool IsValid(object? value)
    {
        if (value is not string text)
            return false;

        return text.All(character => character <= 127);
    }
}
