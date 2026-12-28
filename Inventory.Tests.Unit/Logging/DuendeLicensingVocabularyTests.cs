namespace Inventory.Tests.Unit.Logging;

using System.Reflection;
using Inventory.Logging;
using Microsoft.Extensions.Logging;

[Trait("Category", "Unit")]
public sealed class DuendeLicensingVocabularyTests
{
    public static TheoryData<string> DroppedEventNames => new(DuendeLicenseNotice.NoLicenseConfiguredEventNames);

    [Fact]
    public void TheShippedLicensingAssembly_StillDefinesTheFilteredLoggerCategory()
    {
        // Arrange
        var licensing = Assembly.Load(DuendeLicenseEventConstants.LicensingAssemblyName);

        // Act
        var validator = licensing.GetType(DuendeLicenseNotice.LicenseValidatorSourceContext, throwOnError: false);

        // Assert
        Assert.NotNull(validator);
    }

    [Theory]
    [MemberData(nameof(DroppedEventNames))]
    public void TheShippedLicensingAssembly_StillLogsEveryDroppedEventName(string eventName)
    {
        // Arrange
        var licensingLog = Assembly.Load(DuendeLicenseEventConstants.LicensingAssemblyName)
            .GetType(DuendeLicenseEventConstants.LicensingLogTypeName, throwOnError: true);

        // Act
        var loggerMessage = licensingLog?
            .GetMethod(eventName, BindingFlags.Static | BindingFlags.NonPublic)?
            .GetCustomAttribute<LoggerMessageAttribute>();

        // Assert
        Assert.NotNull(loggerMessage);
        Assert.Null(loggerMessage.EventName);
    }
}
