class LogoutResponse {
  final bool success;
  final String? message;
  final int? statusCode;

  LogoutResponse({
    required this.success,
    this.message,
    this.statusCode,
  });

  factory LogoutResponse.fromJson(Map<String, dynamic> json, int statusCode) {
    return LogoutResponse(
      success: statusCode >= 200 && statusCode < 300,
      message: json['message']?.toString(),
      statusCode: statusCode,
    );
  }

  factory LogoutResponse.error(String message, int statusCode) {
    return LogoutResponse(
      success: false,
      message: message,
      statusCode: statusCode,
    );
  }
}
