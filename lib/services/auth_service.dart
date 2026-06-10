import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/login_request.dart';
import '../models/login_response.dart';
import '../models/register_request.dart';
import '../models/register_response.dart';
import '../models/logout_response.dart';
import '../models/resend_verify_response.dart';
import '../utils/api_constants.dart';

enum AuthStatus {
  success,
  invalidCredentials,
  validationError,
  notFound,
  networkError,
  serverError,
  unknown,
}

class AuthService {
  static const Duration _timeout = Duration(seconds: 15);

  Future<LoginResponse> login(LoginRequest request) async {
    try {
      final response = await http
          .post(
            Uri.parse('${ApiConstants.baseUrl}${ApiConstants.loginEndpoint}'),
            headers: {'Content-Type': 'application/json'},
            body: jsonEncode(request.toJson()),
          )
          .timeout(_timeout);

      final Map<String, dynamic> data = response.body.isNotEmpty
          ? jsonDecode(response.body) as Map<String, dynamic>
          : {};

      if (response.statusCode >= 400) {
        return LoginResponse.error(
          _extractErrorMessage(data),
          response.statusCode,
        );
      }

      return LoginResponse.fromJson(data, response.statusCode);
    } on http.ClientException catch (e) {
      return LoginResponse.error('Lỗi kết nối: ${e.message}', 0);
    } catch (e) {
      return LoginResponse.error(
        'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.',
        0,
      );
    }
  }

  Future<RegisterResponse> register(RegisterRequest request) async {
    try {
      final response = await http
          .post(
            Uri.parse(
              '${ApiConstants.baseUrl}${ApiConstants.registerEndpoint}',
            ),
            headers: {'Content-Type': 'application/json'},
            body: jsonEncode(request.toJson()),
          )
          .timeout(_timeout);

      final Map<String, dynamic> data = response.body.isNotEmpty
          ? jsonDecode(response.body) as Map<String, dynamic>
          : {};

      if (response.statusCode >= 400) {
        return RegisterResponse.error(
          _extractErrorMessage(data),
          response.statusCode,
        );
      }

      return RegisterResponse.fromJson(data, response.statusCode);
    } on http.ClientException catch (e) {
      return RegisterResponse.error('Lỗi kết nối: ${e.message}', 0);
    } catch (e) {
      return RegisterResponse.error(
        'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.',
        0,
      );
    }
  }

  Future<LogoutResponse> logout({
    required String accessToken,
    required String refreshToken,
  }) async {
    try {
      final response = await http
          .post(
            Uri.parse('${ApiConstants.baseUrl}${ApiConstants.logoutEndpoint}'),
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer $accessToken',
            },
            body: jsonEncode({'refresh_token': refreshToken}),
          )
          .timeout(_timeout);

      final Map<String, dynamic> data = response.body.isNotEmpty
          ? jsonDecode(response.body) as Map<String, dynamic>
          : {};

      if (response.statusCode >= 400) {
        return LogoutResponse.error(
          _extractErrorMessage(data),
          response.statusCode,
        );
      }

      return LogoutResponse.fromJson(data, response.statusCode);
    } on http.ClientException catch (e) {
      return LogoutResponse.error('Lỗi kết nối: ${e.message}', 0);
    } catch (e) {
      return LogoutResponse.error(
        'Không thể kết nối đến server. Vui lòng kiểm tra server đang chạy tại ${ApiConstants.baseUrl}',
        0,
      );
    }
  }

  Future<ResendVerifyResponse> resendVerificationEmail(String email) async {
    try {
      final response = await http
          .post(
            Uri.parse(
              '${ApiConstants.baseUrl}${ApiConstants.resendVerifyEndpoint}',
            ),
            headers: {'Content-Type': 'application/json'},
            body: jsonEncode({'email': email}),
          )
          .timeout(_timeout);

      final Map<String, dynamic> data = response.body.isNotEmpty
          ? jsonDecode(response.body) as Map<String, dynamic>
          : {};

      if (response.statusCode >= 400) {
        return ResendVerifyResponse.error(
          _extractErrorMessage(data),
          response.statusCode,
        );
      }

      return ResendVerifyResponse.fromJson(data, response.statusCode);
    } on http.ClientException catch (e) {
      return ResendVerifyResponse.error('Lỗi kết nối: ${e.message}', 0);
    } catch (e) {
      return ResendVerifyResponse.error(
        'Không thể kết nối đến server.',
        0,
      );
    }
  }

  String _extractErrorMessage(Map<String, dynamic> data) {
    final errors = data['errors'];
    if (errors is Map) {
      final messages = <String>[];
      for (final entry in errors.entries) {
        final value = entry.value;
        if (value is Map && value['msg'] != null) {
          messages.add(value['msg'].toString());
        } else if (value is String && value.isNotEmpty) {
          messages.add(value);
        }
      }
      if (messages.isNotEmpty) {
        return messages.join('\n');
      }
    }

    return data['message']?.toString() ?? 'Đã xảy ra lỗi. Vui lòng thử lại.';
  }

  AuthStatus getStatusFromCode(int statusCode) {
    switch (statusCode) {
      case 200:
      case 201:
        return AuthStatus.success;
      case 400:
        return AuthStatus.validationError;
      case 401:
        return AuthStatus.invalidCredentials;
      case 404:
        return AuthStatus.notFound;
      case 422:
        return AuthStatus.validationError;
      case 500:
      case 502:
      case 503:
        return AuthStatus.serverError;
      case 0:
        return AuthStatus.networkError;
      default:
        return AuthStatus.unknown;
    }
  }

  String getErrorMessage(AuthStatus status, String? serverMessage) {
    if (serverMessage != null && serverMessage.isNotEmpty) {
      return serverMessage;
    }

    switch (status) {
      case AuthStatus.success:
        return 'Thành công!';
      case AuthStatus.invalidCredentials:
        return 'Email hoặc mật khẩu không đúng';
      case AuthStatus.validationError:
        return 'Dữ liệu không hợp lệ. Password cần ít nhất 8 ký tự, 1 chữ hoa, 1 số, 1 ký tự đặc biệt.';
      case AuthStatus.notFound:
        return 'Tài khoản không tồn tại';
      case AuthStatus.networkError:
        return 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.';
      case AuthStatus.serverError:
        return 'Server đang bận. Vui lòng thử lại sau.';
      case AuthStatus.unknown:
        return 'Đã xảy ra lỗi. Vui lòng thử lại.';
    }
  }
}
