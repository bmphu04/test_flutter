class ResendVerifyResponse {
  final bool success;
  final String? message;
  final int? statusCode;

  ResendVerifyResponse({
    required this.success,
    this.message,
    this.statusCode,
  });

  factory ResendVerifyResponse.fromJson(
    Map<String, dynamic> json,
    int statusCode,
  ) {
    return ResendVerifyResponse(
      success: statusCode >= 200 && statusCode < 300,
      message: json['message']?.toString(),
      statusCode: statusCode,
    );
  }

  factory ResendVerifyResponse.error(String message, int statusCode) {
    return ResendVerifyResponse(
      success: false,
      message: message,
      statusCode: statusCode,
    );
  }
}
