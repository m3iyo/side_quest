import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'havent_selectedan_adventurer_widget.dart'
    show HaventSelectedanAdventurerWidget;
import 'package:flutter/material.dart';

class HaventSelectedanAdventurerModel
    extends FlutterFlowModel<HaventSelectedanAdventurerWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // State field(s) for TabBar widget.
  TabController? tabBarController;
  int get tabBarCurrentIndex =>
      tabBarController != null ? tabBarController!.index : 0;

  // State field(s) for RatingBar widget.
  double? ratingBarValue1;
  // State field(s) for RatingBar widget.
  double? ratingBarValue2;

  @override
  void initState(BuildContext context) {}

  @override
  void dispose() {
    unfocusNode.dispose();
    tabBarController?.dispose();
  }
}


