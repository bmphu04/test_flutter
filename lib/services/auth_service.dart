import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/login_request.dart';
import '../models/login_response.dart';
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

      return LoginResponse.fromJson(data, response.statusCode);
    } on http.ClientException catch (e) {
      return LoginResponse.error(
        'Lỗi kết nối: ${e.message}',
        0,
      );
    } catch (e) {
      return LoginResponse.error(
        'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.',
        0,
      );
    }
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
        return 'Đăng nhập thành công!';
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
