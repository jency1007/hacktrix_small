import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class ProxyClient extends http.BaseClient {
  final http.Client _inner = http.Client();

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) {
    if (!kIsWeb || !kReleaseMode) return _inner.send(request);
    final proxied = http.Request(
        'POST', Uri.base.resolve('/.netlify/functions/gemini'))
      ..headers['content-type'] = 'application/json'
      ..bodyBytes = (request as http.Request).bodyBytes;
    return _inner.send(proxied);
  }
}
