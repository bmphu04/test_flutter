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
    final result = json['result'];
    final resultMap = result is Map<String, dynamic> ? result : null;

    return LoginResponse(
      success: statusCode >= 200 && statusCode < 300,
      message: json['message']?.toString(),
      accessToken: resultMap?['access_token']?.toString() ??
          json['access_token']?.toString(),
      refreshToken: resultMap?['refresh_token']?.toString() ??
          json['refresh_token']?.toString(),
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
