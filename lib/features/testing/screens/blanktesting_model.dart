import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'blanktesting_widget.dart' show BlanktestingWidget;

import 'package:flutter/material.dart';

class BlanktestingModel extends FlutterFlowModel<BlanktestingWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();

  @override
  void initState(BuildContext context) {}

  @override
  void dispose() {
    unfocusNode.dispose();
  }
} 