import '../../quest/widgets/mission_board_widget.dart';
import '../widgets/thisweeksquest_widget.dart';

import '../../../core/config/flutter_flow/flutter_flow_util.dart';

import 'home_widget.dart' show HomeWidget;

import 'package:flutter/material.dart';

class HomeModel extends FlutterFlowModel<HomeWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // Model for Thisweeksquest component.
  late ThisweeksquestModel thisweeksquestModel;
  // Model for MissionBoard component.
  late MissionBoardModel missionBoardModel1;
  // Model for MissionBoard component.
  late MissionBoardModel missionBoardModel2;

  @override
  void initState(BuildContext context) {
    thisweeksquestModel = createModel(context, () => ThisweeksquestModel());
    missionBoardModel1 = createModel(context, () => MissionBoardModel());
    missionBoardModel2 = createModel(context, () => MissionBoardModel());
  }

  @override
  void dispose() {
    unfocusNode.dispose();
    thisweeksquestModel.dispose();
    missionBoardModel1.dispose();
    missionBoardModel2.dispose();
  }
}


