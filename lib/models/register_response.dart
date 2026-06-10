class RegisterResponse {
  final bool success;
  final String? message;
  final int? statusCode;
  final bool emailSent;
  final String? verifyUrl;

  RegisterResponse({
    required this.success,
    this.message,
    this.statusCode,
    this.emailSent = false,
    this.verifyUrl,
  });

  factory RegisterResponse.fromJson(Map<String, dynamic> json, int statusCode) {
    final result = json['result'];
    final resultMap = result is Map<String, dynamic> ? result : null;

    return RegisterResponse(
      success: statusCode >= 200 && statusCode < 300,
      message: resultMap?['message']?.toString() ?? json['message']?.toString(),
      statusCode: statusCode,
      emailSent: resultMap?['emailSent'] == true,
      verifyUrl: resultMap?['verifyUrl']?.toString(),
    );
  }

  factory RegisterResponse.error(String message, int statusCode) {
    return RegisterResponse(
      success: false,
      message: message,
      statusCode: statusCode,
    );
  }
}
