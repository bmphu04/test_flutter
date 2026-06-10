class LoginResponse {
  final bool success;
  final String? message;
  final String? accessToken;
  final String? refreshToken;
  final int? statusCode;

  LoginResponse({
    required this.success,
    this.message,
    this.accessToken,
    this.refreshToken,
    this.statusCode,
  });

  factory LoginResponse.fromJson(Map<String, dynamic> json, int statusCode) {
    return LoginResponse(
      success: statusCode >= 200 && statusCode < 300,
      message: json['message']?.toString(),
      accessToken: json['access_token']?.toString(),
      refreshToken: json['refresh_token']?.toString(),
      statusCode: statusCode,
    );
  }

  factory LoginResponse.error(String message, int statusCode) {
    return LoginResponse(
      success: false,
      message: message,
      statusCode: statusCode,
    );
  }
}
