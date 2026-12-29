namespace Inventory.Tests.Unit.Telemetry;

using System.Diagnostics;
using System.Security.Claims;
using Inventory.Telemetry;

[Trait("Category", "Unit")]
public sealed class CallerTraceTests
{
    [Fact]
    public void Tag_NamesTheUser()
    {
        // Arrange
        var userId = Generated.NewUserId().ToString();
        using var activity = new Activity(Generated.NewLettersOnlyToken());

        // Act
        CallerTrace.Tag(activity, SignedIn(userId, Generated.NewLettersOnlyToken()));

        // Assert
        Assert.Equal(userId, activity.GetTagItem(CallerTrace.UserTagName));
    }

    [Fact]
    public void Tag_GivesEveryRequestOfOneSessionTheSameHash()
    {
        // Arrange
        var user = SignedIn(Generated.NewUserId().ToString(), Generated.NewLettersOnlyToken());
        using var first = new Activity(Generated.NewLettersOnlyToken());
        using var second = new Activity(Generated.NewLettersOnlyToken());

        // Act
        CallerTrace.Tag(first, user);
        CallerTrace.Tag(second, user);

        // Assert
        Assert.NotNull(first.GetTagItem(CallerTrace.SessionHashTagName));
        Assert.Equal(first.GetTagItem(CallerTrace.SessionHashTagName), second.GetTagItem(CallerTrace.SessionHashTagName));
    }

    [Fact]
    public void Tag_TellsTwoSessionsOfOneUserApart()
    {
        // Arrange
        var userId = Generated.NewUserId().ToString();
        using var first = new Activity(Generated.NewLettersOnlyToken());
        using var second = new Activity(Generated.NewLettersOnlyToken());

        // Act
        CallerTrace.Tag(first, SignedIn(userId, Generated.NewLettersOnlyToken()));
        CallerTrace.Tag(second, SignedIn(userId, Generated.NewLettersOnlyToken()));

        // Assert
        Assert.NotEqual(first.GetTagItem(CallerTrace.SessionHashTagName), second.GetTagItem(CallerTrace.SessionHashTagName));
    }

    [Fact]
    public void Tag_NeverRecordsTheSessionId()
    {
        // Arrange
        var sessionId = Generated.NewLettersOnlyToken();
        using var activity = new Activity(Generated.NewLettersOnlyToken());

        // Act
        CallerTrace.Tag(activity, SignedIn(Generated.NewUserId().ToString(), sessionId));

        // Assert
        Assert.DoesNotContain(activity.TagObjects, tag => Equals(tag.Value, sessionId));
    }

    [Fact]
    public void Tag_LeavesAnAnonymousRequestUntagged()
    {
        // Arrange
        var anonymous = new ClaimsPrincipal(new ClaimsIdentity());
        using var activity = new Activity(Generated.NewLettersOnlyToken());

        // Act
        CallerTrace.Tag(activity, anonymous);

        // Assert
        Assert.Empty(activity.TagObjects);
    }

    [Fact]
    public void Tag_AcceptsARequestThatIsNotTraced()
    {
        // Arrange
        var user = SignedIn(Generated.NewUserId().ToString(), Generated.NewLettersOnlyToken());

        // Act
        var exception = Record.Exception(() => CallerTrace.Tag(activity: null, user));

        // Assert
        Assert.Null(exception);
    }

    private static ClaimsPrincipal SignedIn(string userId, string sessionId) =>
        new(new ClaimsIdentity([new Claim(HostingConstants.SubjectClaim, userId), new Claim(HostingConstants.SessionIdClaim, sessionId)]));
}
