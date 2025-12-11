# Opens the LibFriend site in the default browser
param(
    [string]$Url = 'http://localhost:5000'
)

Start-Process $Url
