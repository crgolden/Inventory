namespace Inventory;

internal static class HostingConstants
{
    internal const string ManualsApiPath = "/manuals/api";

    internal const string ProductsApiPath = "/products/api";

    internal const string CatalogApiPath = "/catalog/api";

    internal const string FallbackPage = "/index.html";

    internal const string LogDataStreamType = "logs";

    internal const string LogDataStreamDataset = "app";

    internal const string UnversionedAssembly = "0.0.0";

    internal const string DeploymentEnvironmentAttribute = "deployment.environment";

    internal const string HostingMeterName = "Microsoft.AspNetCore.Hosting";

    internal const string SubjectClaim = "sub";

    internal const string SessionIdClaim = "sid";

    internal const string EmailClaim = "email";

    internal const string UserIdLogProperty = "UserId";

    internal const string UserEmailLogProperty = "UserEmail";

    internal const string TerminatedUnexpectedly = "Application terminated unexpectedly";
}
