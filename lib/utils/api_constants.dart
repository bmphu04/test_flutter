import 'package:flutter/foundation.dart';

class ApiConstants {
  static String get baseUrl {
    if (kIsWeb) {
      return 'http://localhost:4000';
    }
    return 'http://10.0.2.2:4000';
  }

  static const String loginEndpoint = '/auth/login';
  static const String registerEndpoint = '/members/register';
  static const String resendVerifyEndpoint = '/members/resend-email-verify-token';
  static const String logoutEndpoint = '/members/logout';
}
