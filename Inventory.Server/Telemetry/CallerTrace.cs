namespace Inventory.Telemetry;

using System.Diagnostics;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

internal static class CallerTrace
{
    internal const string UserTagName = "enduser.id";

    internal const string SessionHashTagName = "session.hash";

    internal static void Tag(Activity? activity, ClaimsPrincipal user)
    {
        activity?.SetTag(UserTagName, user.FindFirstValue(HostingConstants.SubjectClaim));
        activity?.SetTag(SessionHashTagName, HashOf(user.FindFirstValue(HostingConstants.SessionIdClaim)));
    }

    private static string? HashOf(string? sessionId) =>
        sessionId is null ? null : Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(sessionId)));
}
