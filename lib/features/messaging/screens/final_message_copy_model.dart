import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'final_message_copy_widget.dart' show FinalMessageCopyWidget;

import 'package:flutter/material.dart';

class FinalMessageCopyModel extends FlutterFlowModel<FinalMessageCopyWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();

  @override
  void initState(BuildContext context) {}

  @override
  void dispose() {
    unfocusNode.dispose();
  }
} 