class RegisterRequest {
  final String name;
  final String email;
  final String password;
  final String confirmPassword;

  RegisterRequest({
    required this.name,
    required this.email,
    required this.password,
    required this.confirmPassword,
  });

  String get _citizenId {
    final suffix = (DateTime.now().millisecondsSinceEpoch % 1000000000)
        .toString()
        .padLeft(9, '0');
    return '079$suffix';
  }

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'gender': 'male',
      'email': email,
      'citizen_id': _citizenId,
      'password': password,
      'confirm_password': confirmPassword,
      'date_of_birth': '01/01/2000',
      'medical_conditions': false,
    };
  }
}
