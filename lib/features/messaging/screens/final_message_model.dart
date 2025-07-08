import '../widgets/message_widget.dart';
import '../widgets/messagebubble_widget.dart';
import '../../quest/widgets/pending_quest_widget.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'final_message_widget.dart' show FinalMessageWidget;

import 'package:flutter/material.dart';

class FinalMessageModel extends FlutterFlowModel<FinalMessageWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // Model for PendingQuest component.
  late PendingQuestModel pendingQuestModel;
  // Model for messagebubble component.
  late MessagebubbleModel messagebubbleModel1;
  // Model for messagebubble component.
  late MessagebubbleModel messagebubbleModel2;
  // Model for messagebubble component.
  late MessagebubbleModel messagebubbleModel3;
  // Model for messagebubble component.
  late MessagebubbleModel messagebubbleModel4;
  // Model for messagebubble component.
  late MessagebubbleModel messagebubbleModel5;
  // Model for message component.
  late MessageModel messageModel;

  @override
  void initState(BuildContext context) {
    pendingQuestModel = createModel(context, () => PendingQuestModel());
    messagebubbleModel1 = createModel(context, () => MessagebubbleModel());
    messagebubbleModel2 = createModel(context, () => MessagebubbleModel());
    messagebubbleModel3 = createModel(context, () => MessagebubbleModel());
    messagebubbleModel4 = createModel(context, () => MessagebubbleModel());
    messagebubbleModel5 = createModel(context, () => MessagebubbleModel());
    messageModel = createModel(context, () => MessageModel());
  }

  @override
  void dispose() {
    unfocusNode.dispose();
    pendingQuestModel.dispose();
    messagebubbleModel1.dispose();
    messagebubbleModel2.dispose();
    messagebubbleModel3.dispose();
    messagebubbleModel4.dispose();
    messagebubbleModel5.dispose();
    messageModel.dispose();
  }
}


