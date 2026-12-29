using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;

namespace Common.Serialization;

public sealed partial class ExplicitOffsetDateTimeOffsetConverter : JsonConverter<DateTimeOffset>
{
  [GeneratedRegex(@"(?:Z|[+-]\d{2}:\d{2})$", RegexOptions.Compiled)]
  private static partial Regex OffsetPattern { get; }

  public override DateTimeOffset Read(
    ref Utf8JsonReader reader,
    Type typeToConvert,
    JsonSerializerOptions options
  )
  {
    if (reader.TokenType != JsonTokenType.String)
      throw new JsonException("A timestamp with an explicit timezone offset is required.");

    var value = reader.GetString();

    if (string.IsNullOrWhiteSpace(value) || !OffsetPattern.IsMatch(value))
    {
      throw new JsonException("The timestamp must include an explicit timezone offset.");
    }

    if (
      !DateTimeOffset.TryParse(
        value,
        CultureInfo.InvariantCulture,
        DateTimeStyles.None,
        out var result
      )
    )
    {
      throw new JsonException("Invalid timestamp format.");
    }

    return result;
  }

  public override void Write(
    Utf8JsonWriter writer,
    DateTimeOffset value,
    JsonSerializerOptions options
  )
  {
    writer.WriteStringValue(value);
  }
}
