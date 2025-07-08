import '../../messaging/widgets/quest_message_widget.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'history_view_widget.dart' show HistoryViewWidget;
import 'package:flutter/material.dart';

class HistoryViewModel extends FlutterFlowModel<HistoryViewWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // Model for QuestMessage component.
  late QuestMessageModel questMessageModel;

  @override
  void initState(BuildContext context) {
    questMessageModel = createModel(context, () => QuestMessageModel());
  }

  @override
  void dispose() {
    unfocusNode.dispose();
    questMessageModel.dispose();
  }
}


