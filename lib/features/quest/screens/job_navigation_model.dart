import '../widgets/pick_adventurer_widget.dart';
import '../widgets/quest_history_widget.dart';
import '../widgets/working_adventurer_copy_widget.dart';
import '../widgets/working_adventurer_widget.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'job_navigation_widget.dart' show JobNavigationWidget;
import 'package:flutter/material.dart';

class JobNavigationModel extends FlutterFlowModel<JobNavigationWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // State field(s) for TabBar widget.
  TabController? tabBarController;
  int get tabBarCurrentIndex =>
      tabBarController != null ? tabBarController!.index : 0;

  // Model for PickAdventurer component.
  late PickAdventurerModel pickAdventurerModel;
  // Model for WorkingAdventurer component.
  late WorkingAdventurerModel workingAdventurerModel;
  // Model for WorkingAdventurerCopy component.
  late WorkingAdventurerCopyModel workingAdventurerCopyModel;
  // Model for QuestHistory component.
  late QuestHistoryModel questHistoryModel;

  @override
  void initState(BuildContext context) {
    pickAdventurerModel = createModel(context, () => PickAdventurerModel());
    workingAdventurerModel =
        createModel(context, () => WorkingAdventurerModel());
    workingAdventurerCopyModel =
        createModel(context, () => WorkingAdventurerCopyModel());
    questHistoryModel = createModel(context, () => QuestHistoryModel());
  }

  @override
  void dispose() {
    unfocusNode.dispose();
    tabBarController?.dispose();
    pickAdventurerModel.dispose();
    workingAdventurerModel.dispose();
    workingAdventurerCopyModel.dispose();
    questHistoryModel.dispose();
  }
}


